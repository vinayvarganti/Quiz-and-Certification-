"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Award, Download, Eye, Calendar, User, Trophy, Star } from "lucide-react"
import { generateCertificatePDF } from "@/lib/pdf-generator"

interface Certificate {
  _id: string
  quizId: {
    title: string
    category: string
  }
  score: number
  certificateId: string
  completedAt: string
}

interface CertificateViewerProps {
  certificate: Certificate
  userName: string
  userEmail: string
}

export function CertificateViewer({ certificate, userName, userEmail }: CertificateViewerProps) {
  const [isDownloading, setIsDownloading] = useState(false)

  const handleDownloadCertificate = async () => {
    setIsDownloading(true)
    try {
      const result = {
        quizId: certificate._id,
        quizTitle: certificate.quizId.title,
        score: certificate.score,
        passed: true,
        correctCount: Math.round((certificate.score / 100) * 5), // Assuming 5 questions
        totalQuestions: 5,
        timestamp: certificate.completedAt,
        userEmail: userEmail,
      }
      await generateCertificatePDF(result)
    } catch (error) {
      console.error("Error generating PDF:", error)
      alert("Failed to generate certificate. Please try again.")
    } finally {
      setIsDownloading(false)
    }
  }

  const completedDate = new Date(certificate.completedAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  const expiryDate = new Date(
    new Date(certificate.completedAt).getTime() + 365 * 24 * 60 * 60 * 1000
  ).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <Eye className="w-4 h-4" />
          View Certificate
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Award className="w-5 h-5 text-primary" />
            Certificate of Completion
          </DialogTitle>
        </DialogHeader>

        {/* Certificate Display */}
        <div className="relative">
          {/* Certificate Background */}
          <Card className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-primary/10 border-2 border-primary/20">
            {/* Decorative Elements */}
            <div className="absolute top-4 left-4 w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <Award className="w-8 h-8 text-primary" />
            </div>
            <div className="absolute top-4 right-4 w-16 h-16 rounded-full bg-success/10 flex items-center justify-center">
              <Trophy className="w-8 h-8 text-success" />
            </div>

            {/* Certificate Content */}
            <div className="p-12 text-center space-y-6">
              {/* Header */}
              <div className="space-y-2">
                <h1 className="text-4xl font-bold text-foreground">Certificate of Completion</h1>
                <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
              </div>

              {/* Recipient */}
              <div className="space-y-4">
                <p className="text-lg text-muted-foreground">This is to certify that</p>
                <div className="space-y-2">
                  <h2 className="text-3xl font-bold text-foreground">{userName}</h2>
                  <p className="text-sm text-muted-foreground">{userEmail}</p>
                </div>
              </div>

              {/* Achievement */}
              <div className="space-y-4">
                <p className="text-lg text-muted-foreground">has successfully completed the course</p>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-primary">{certificate.quizId.title}</h3>
                  <Badge className="bg-primary/20 text-primary border-primary/30">
                    {certificate.quizId.category}
                  </Badge>
                </div>
              </div>

              {/* Score */}
              <div className="flex items-center justify-center gap-2">
                <Star className="w-5 h-5 text-yellow-500" />
                <span className="text-xl font-semibold text-foreground">
                  Score: {certificate.score}%
                </span>
                <Star className="w-5 h-5 text-yellow-500" />
              </div>

              {/* Certificate Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 pt-8 border-t border-border/30">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-muted-foreground" />
                  <div className="text-left">
                    <p className="text-sm text-muted-foreground">Issued Date</p>
                    <p className="font-semibold text-foreground">{completedDate}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-muted-foreground" />
                  <div className="text-left">
                    <p className="text-sm text-muted-foreground">Valid Until</p>
                    <p className="font-semibold text-foreground">{expiryDate}</p>
                  </div>
                </div>
              </div>

              {/* Certificate ID */}
              <div className="pt-4">
                <p className="text-xs text-muted-foreground">Certificate ID</p>
                <p className="font-mono text-sm text-foreground">{certificate.certificateId}</p>
              </div>

              {/* Signature Line */}
              <div className="pt-8">
                <div className="w-48 h-px bg-border mx-auto mb-2"></div>
                <p className="text-sm text-muted-foreground">LearnHub Administrator</p>
              </div>
            </div>

            {/* Decorative Border */}
            <div className="absolute inset-0 border-8 border-primary/10 rounded-lg pointer-events-none"></div>
          </Card>

          {/* Download Button */}
          <div className="flex justify-center mt-6">
            <Button
              onClick={handleDownloadCertificate}
              disabled={isDownloading}
              className="gap-2 bg-primary hover:bg-primary/90"
            >
              <Download className="w-4 h-4" />
              {isDownloading ? "Generating PDF..." : "Download Certificate"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}