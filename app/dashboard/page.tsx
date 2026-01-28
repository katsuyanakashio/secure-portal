// app/dashboard/page.tsx
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth/jwt';
import DashboardClient from './dashboard-client';

export default async function DashboardPage() {
  const session = await getSession();

  if (!session) {
    redirect('/login');
  }

  return <DashboardClient user={session} />;
}
```

`app/dashboard/dashboard-client.tsx` を作成:
```typescript
// app/dashboard/dashboard-client.tsx
'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LogOut, User, Mail, Calendar, Shield } from 'lucide-react';

interface DashboardClientProps {
  user: {
    userId: string;
    email: string;
    name: string;
    role: string;
  };
}

export default function DashboardClient({ user }: DashboardClientProps) {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/login');
      router.refresh();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">SecurePortal</h1>
            <Button onClick={handleLogout} variant="outline">
              <LogOut className="mr-2 h-4 w-4" />
              ログアウト
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            ようこそ、{user.name}さん
          </h2>
          <p className="text-gray-600">ダッシュボードへようこそ</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* プロフィールカード */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="mr-2 h-5 w-5 text-blue-600" />
                プロフィール
              </CardTitle>
              <CardDescription>あなたのアカウント情報</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center text-sm">
                <User className="mr-2 h-4 w-4 text-gray-400" />
                <span className="font-medium">名前:</span>
                <span className="ml-2 text-gray-600">{user.name}</span>
              </div>
              <div className="flex items-center text-sm">
                <Mail className="mr-2 h-4 w-4 text-gray-400" />
                <span className="font-medium">メール:</span>
                <span className="ml-2 text-gray-600">{user.email}</span>
              </div>
              <div className="flex items-center text-sm">
                <Shield className="mr-2 h-4 w-4 text-gray-400" />
                <span className="font-medium">権限:</span>
                <span className="ml-2 text-gray-600">{user.role}</span>
              </div>
            </CardContent>
          </Card>

          {/* 統計カード1 */}
          <Card>
            <CardHeader>
              <CardTitle>アクティビティ</CardTitle>
              <CardDescription>最近のアクティビティ</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <p className="text-4xl font-bold text-blue-600">0</p>
                <p className="text-sm text-gray-600 mt-2">今週のログイン回数</p>
              </div>
            </CardContent>
          </Card>

          {/* 統計カード2 */}
          <Card>
            <CardHeader>
              <CardTitle>セキュリティ</CardTitle>
              <CardDescription>アカウントの安全性</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">2段階認証</span>
                  <span className="text-xs bg-gray-200 px-2 py-1 rounded">未設定</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">最終ログイン</span>
                  <span className="text-xs text-gray-600">今日</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 追加コンテンツエリア */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>クイックアクション</CardTitle>
              <CardDescription>よく使う機能へのショートカット</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Button variant="outline" className="h-24 flex flex-col">
                  <Calendar className="h-6 w-6 mb-2" />
                  <span className="text-sm">スケジュール</span>
                </Button>
                <Button variant="outline" className="h-24 flex flex-col">
                  <User className="h-6 w-6 mb-2" />
                  <span className="text-sm">プロフィール編集</span>
                </Button>
                <Button variant="outline" className="h-24 flex flex-col">
                  <Shield className="h-6 w-6 mb-2" />
                  <span className="text-sm">セキュリティ</span>
                </Button>
                <Button variant="outline" className="h-24 flex flex-col">
                  <Mail className="h-6 w-6 mb-2" />
                  <span className="text-sm">メッセージ</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}