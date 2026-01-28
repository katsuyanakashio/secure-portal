import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Shield, Lock, Zap } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center lg:pt-32">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
            <span className="block">安全でモダンな</span>
            <span className="block text-blue-600">認証システム</span>
          </h1>
          <p className="mt-6 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-8 md:text-xl md:max-w-3xl">
            SecurePortalは、最新のセキュリティ技術を使用した
            <br />
            安全で使いやすい認証プラットフォームです
          </p>
          <div className="mt-10 max-w-md mx-auto sm:flex sm:justify-center md:mt-12">
            <div className="rounded-md shadow">
              <Link href="/register">
                <Button size="lg" className="w-full sm:w-auto">
                  今すぐ始める
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="mt-3 rounded-md shadow sm:mt-0 sm:ml-3">
              <Link href="/login">
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  ログイン
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-900">
              主な機能
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              安全性と使いやすさを両立
            </p>
          </div>

          <div className="mt-16">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              <div className="text-center">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-600 text-white mx-auto">
                  <Shield className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-lg font-medium text-gray-900">
                  強固なセキュリティ
                </h3>
                <p className="mt-2 text-base text-gray-600">
                  JWT認証とbcryptによるパスワードハッシュ化で
                  <br />
                  あなたのデータを保護します
                </p>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-purple-600 text-white mx-auto">
                  <Lock className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-lg font-medium text-gray-900">
                  プライバシー保護
                </h3>
                <p className="mt-2 text-base text-gray-600">
                  HTTPOnly Cookieとセキュアな通信で
                  <br />
                  個人情報を守ります
                </p>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-green-600 text-white mx-auto">
                  <Zap className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-lg font-medium text-gray-900">
                  高速レスポンス
                </h3>
                <p className="mt-2 text-base text-gray-600">
                  Next.js 14の最新技術により
                  <br />
                  快適な操作性を実現
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-blue-600">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8 lg:flex lg:items-center lg:justify-between">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            <span className="block">準備はできましたか？</span>
            <span className="block text-blue-200">今すぐ始めましょう。</span>
          </h2>
          <div className="mt-8 flex lg:mt-0 lg:flex-shrink-0">
            <div className="inline-flex rounded-md shadow">
              <Link href="/register">
                <Button size="lg" variant="secondary">
                  無料で始める
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}