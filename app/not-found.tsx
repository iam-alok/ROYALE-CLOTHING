import Link from 'next/link';
import NeonButton from '@/components/ui/NeonButton';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <p className="font-display text-[8rem] font-bold leading-none gold-text sm:text-[12rem]">
        404
      </p>
      <h1 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
        This page slipped off the runway.
      </h1>
      <p className="mt-3 max-w-md text-white/60">
        The look you're searching for doesn't exist or has moved. Let's get you
        back to the collection.
      </p>
      <div className="mt-8">
        <Link href="/">
          <NeonButton variant="solid">Back to Home</NeonButton>
        </Link>
      </div>
    </main>
  );
}
