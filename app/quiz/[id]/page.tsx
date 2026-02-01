"use client"
import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { QuizInterface } from "@/components/quiz-interface"
import { quizData } from "@/lib/quiz-data"
import type { Quiz } from "@/lib/quiz-data"

export default function QuizPage() {
  const params = useParams()
  const router = useRouter()
  const quizId = params.id as string
  const [quiz, setQuiz] = useState<Quiz | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const token = localStorage.getItem("auth_token")
        if (!token) {
          router.push("/login")
          return
        }

        // Fetch quiz details
        const quizResponse = await fetch(`http://localhost:5000/api/quiz/${quizId}`)
        if (!quizResponse.ok) {
          throw new Error("Quiz not found")
        }
        const quizDetails = await quizResponse.json()

        // Fetch quiz questions
        const questionsResponse = await fetch(`http://localhost:5000/api/quiz/${quizId}/questions`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        if (!questionsResponse.ok) {
          throw new Error("Failed to load questions")
        }
        const questions = await questionsResponse.json()

        // Map to frontend format
        const mappedQuiz: Quiz = {
          id: quizDetails._id,
          title: quizDetails.title,
          description: quizDetails.description,
          category: quizDetails.category,
          difficulty: quizDetails.difficulty.charAt(0).toUpperCase() + quizDetails.difficulty.slice(1) as "Beginner" | "Intermediate" | "Advanced",
          duration: quizDetails.duration,
          passingScore: quizDetails.passingScore,
          questions: questions.map((q: any) => ({
            id: q._id,
            question: q.question,
            options: q.options,
            correctAnswer: -1, // Not provided by backend for security
          })),
        }

        setQuiz(mappedQuiz)
      } catch (err: any) {
        console.error("Failed to fetch quiz:", err)
        setError(err.message)
        // Fallback to local data
        const localQuiz = quizData[quizId as keyof typeof quizData]
        if (localQuiz) {
          setQuiz(localQuiz)
        }
      } finally {
        setLoading(false)
      }
    }

    fetchQuiz()
  }, [quizId, router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading quiz...</p>
        </div>
      </div>
    )
  }

  if (!quiz) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-2">Quiz not found</h1>
          <p className="text-muted-foreground mb-4">{error}</p>
          <button onClick={() => router.push("/")} className="text-primary hover:underline">
            Back to courses
          </button>
        </div>
      </div>
    )
  }

  return <QuizInterface quiz={quiz} />
}
