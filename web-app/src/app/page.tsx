"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function LandingPage() {

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-4 md:px-12">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">AI</span>
          </div>
          <span className="text-xl font-semibold">ProductivAI</span>
        </div>

        <div className="flex items-center space-x-4">
          <Link href="/meeting">
            <Button 
              variant="ghost"
              className="text-gray-300 hover:text-white"
            >
              Explore Meetings
            </Button>
          </Link>
          <Link href="/live-meeting">
            <Button variant="primary">
              Start Live Session
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative">
        {/* Grid background pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8ZGVmcz4KICAgIDxwYXR0ZXJuIGlkPSJncmlkIiB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPgogICAgICA8cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMjEyMTIxIiBzdHJva2Utd2lkdGg9IjEiLz4KICAgIDwvcGF0dGVybj4KICA8L2RlZnM+CiAgPHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPgo8L3N2Zz4=')] opacity-20"></div>
        
        <div className="relative px-6 py-20 md:py-32 text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            See Your Meetings Like Never Before
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 mb-12 leading-relaxed max-w-3xl mx-auto">
            Get real-time insights, feedback, and summaries — powered by AI that listens and learns as you speak.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link href="/meeting">
              <Button 
                size="lg" 
                variant="primary"
                className="text-lg px-8 py-4"
              >
                Try AI Meeting Insights Free
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button 
                size="lg" 
                variant="outline"
                className="text-lg px-8 py-4"
              >
                View Dashboard Demo
              </Button>
            </Link>
          </div>

          {/* Enhanced Features */}
          <div className="flex flex-wrap justify-center gap-3 max-w-2xl mx-auto">
            {/* Meeting Insights - Featured */}
            <div className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 text-blue-300 font-medium text-lg">
              🎯 Meeting Insights
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
