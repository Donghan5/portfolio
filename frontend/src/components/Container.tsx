import type { ReactNode } from 'react';

export default function Container({
  children,
  narrow = false,
}: {
  children: ReactNode;
  narrow?: boolean;
}) {
  return (
    <div
      className={`mx-auto w-full px-4 sm:px-8 ${narrow ? 'max-w-[960px]' : 'max-w-[1120px]'}`}
    >
      {children}
    </div>
  );
}
