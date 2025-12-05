'use client';

import { Component, ReactNode } from 'react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export default class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static override getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      error,
    };
  }

  override componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    this.props.onError?.(error, errorInfo);
  }

  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
    });
  };

  handleReload = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-muted/50">
          <Card className="max-w-2xl w-full">
            <CardHeader>
              <div className="flex items-center space-x-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10">
                  <AlertTriangle className="h-6 w-6 text-destructive" />
                </div>
                <div>
                  <CardTitle className="text-2xl">
                    오류가 발생했습니다
                  </CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">
                    예상치 못한 오류가 발생했습니다
                  </p>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Error Message */}
              <div className="rounded-lg bg-destructive/10 border border-destructive/20 p-4">
                <p className="text-sm font-medium text-destructive mb-2">
                  오류 메시지:
                </p>
                <p className="text-sm text-muted-foreground font-mono">
                  {this.state.error?.message || '알 수 없는 오류'}
                </p>
              </div>

              {/* Error Stack (Development Only) */}
              {process.env.NODE_ENV === 'development' &&
                this.state.error?.stack && (
                  <details className="rounded-lg bg-muted p-4 text-xs">
                    <summary className="cursor-pointer font-medium mb-2">
                      상세 정보 (개발 모드)
                    </summary>
                    <pre className="overflow-auto whitespace-pre-wrap text-muted-foreground">
                      {this.state.error.stack}
                    </pre>
                  </details>
                )}

              {/* Suggestions */}
              <div className="rounded-lg bg-muted p-4">
                <p className="text-sm font-medium mb-2">해결 방법:</p>
                <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                  <li>페이지를 새로고침해보세요</li>
                  <li>브라우저 캐시를 삭제해보세요</li>
                  <li>문제가 지속되면 관리자에게 문의하세요</li>
                </ul>
              </div>
            </CardContent>

            <CardFooter className="flex flex-col sm:flex-row gap-3">
              <Button
                onClick={this.handleReset}
                variant="outline"
                className="w-full sm:w-auto"
              >
                다시 시도
              </Button>
              <Button
                onClick={this.handleReload}
                variant="outline"
                className="w-full sm:w-auto"
              >
                <RefreshCw className="mr-2 h-4 w-4" />
                페이지 새로고침
              </Button>
              <Button
                onClick={this.handleGoHome}
                className="w-full sm:w-auto"
              >
                <Home className="mr-2 h-4 w-4" />
                홈으로 이동
              </Button>
            </CardFooter>
          </Card>
        </div>
      );
    }

    return this.props.children;
  }
}

// Simple Error Display Component
interface ErrorDisplayProps {
  title?: string;
  message: string;
  error?: Error;
  onRetry?: () => void;
  className?: string;
}

export function ErrorDisplay({
  title = '오류가 발생했습니다',
  message,
  error,
  onRetry,
  className,
}: ErrorDisplayProps) {
  return (
    <div className={className}>
      <Card className="border-destructive/50">
        <CardContent className="pt-6">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10">
              <AlertTriangle className="h-6 w-6 text-destructive" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="text-sm text-muted-foreground">{message}</p>
              {error && process.env.NODE_ENV === 'development' && (
                <p className="text-xs text-destructive font-mono">
                  {error.message}
                </p>
              )}
            </div>
            {onRetry && (
              <Button onClick={onRetry} variant="outline">
                <RefreshCw className="mr-2 h-4 w-4" />
                다시 시도
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
