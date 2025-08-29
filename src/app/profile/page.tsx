import ProfileForm from '@/components/profile-form';
import { Button } from '@/components/ui/button';
import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';

export default function ProfilePage() {
  return (
    <div className="flex min-h-screen w-full bg-muted/40 font-body">
      <div className="flex flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center border-b bg-background px-4 sm:px-6">
          <Button asChild variant="outline" size="icon" className="h-9 w-9">
            <Link href="/">
              <ChevronLeft className="h-5 w-5" />
              <span className="sr-only">Back to Dashboard</span>
            </Link>
          </Button>
          <h1 className="ml-4 text-xl font-semibold">My Profile</h1>
        </header>

        <main className="flex-1 p-4 sm:p-6">
          <div className="max-w-4xl mx-auto">
            <ProfileForm />
          </div>
        </main>
      </div>
    </div>
  );
}
