'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ArrowLeft, BrainCircuit, Loader2, Sparkles } from 'lucide-react';
import { getResumeImprovementSuggestionsAction } from './actions';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function ResumeAnalyzerPage() {
  const [jobDescription, setJobDescription] = useState('');
  const [resumeText, setResumeText] = useState('');
  const [suggestions, setSuggestions] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (!jobDescription || !resumeText) {
      setError('Please fill in both the job description and your resume.');
      return;
    }
    setError('');
    setIsLoading(true);
    setSuggestions('');

    try {
      const result = await getResumeImprovementSuggestionsAction({
        jobDescription,
        resumeText,
      });
      if (result.suggestions) {
        setSuggestions(result.suggestions);
      } else {
        setError('The AI could not generate suggestions. Please try again.');
      }
    } catch (e) {
      console.error(e);
      setError('An unexpected error occurred. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-10 border-b bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Button variant="ghost" asChild>
            <Link href="/" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Portfolio
            </Link>
          </Button>
          <Badge variant="outline">
            <BrainCircuit className="mr-2 h-4 w-4" />
            AI-Powered
          </Badge>
        </div>
      </header>
      <main className="py-12 sm:py-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-headline text-3xl font-bold tracking-tight text-primary sm:text-5xl">
              AI-Powered Resume Analyzer
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Paste a job description and your resume to get personalized
              suggestions for improvement.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Job Description</CardTitle>
                <CardDescription>
                  Paste the full job description below.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="e.g., Software Engineer at Google..."
                  className="h-64 resize-none"
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                />
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Your Resume</CardTitle>
                <CardDescription>
                  Paste the text content of your resume.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="e.g., John Doe - Software Engineer..."
                  className="h-64 resize-none font-code"
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                />
              </CardContent>
            </Card>
          </div>

          <div className="mt-8 flex justify-center">
            <Button size="lg" onClick={handleAnalyze} disabled={isLoading}>
              {isLoading ? (
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-5 w-5" />
              )}
              {isLoading ? 'Analyzing...' : 'Analyze My Resume'}
            </Button>
          </div>

          {error && (
             <div className="mt-8 mx-auto max-w-4xl">
              <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            </div>
          )}

          {suggestions && (
            <Card className="mx-auto mt-12 max-w-4xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="text-accent" />
                  Improvement Suggestions
                </CardTitle>
                <CardDescription>
                  Here are some AI-generated tips to better align your resume
                  with the job description.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div
                  className="prose prose-sm max-w-none rounded-md border bg-secondary/50 p-4 text-foreground"
                  dangerouslySetInnerHTML={{
                    __html: suggestions.replace(/\n/g, '<br />'),
                  }}
                />
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}
