import Script from 'next/script';

interface ForgotPasswordEmailTemplateProps {
  code: string;
}

export const ForgotPasswordEmailTemplate = (
  props: ForgotPasswordEmailTemplateProps,
) => {
  return (
    <div className="size-full p-16 flex flex-col gap-12 bg-background text-foreground">
      <Script src="https://cdn.tailwindcss.com" />
      <div className="flex flex-col gap-5 size-full">
        <div className="flex flex-col gap-4">
          <h1 className="text-5xl font-bold drop-shadow-blue-glow">
            Forgot Password
          </h1>

          <h3 className="text-pretty">
            It seems like you lost your way, here is your emergency code. Please
            always keep it secret.
          </h3>
        </div>

        <div className="flex items-center gap-2">
          {props.code.split('').map((letter) => (
            <div
              key={letter}
              className="p-4 text-3xl font-bold rounded-lg border bg-card text-card-foreground shadow-sm"
            >
              {letter}
            </div>
          ))}
        </div>

        <div className="flex items-center gap-1">
          <span className="font-bold">Need more help?</span>{' '}
          <a
            className="underline underline-offset-2"
            href="https://instagram.com/eurekaitb"
          >
            Please contact us.
          </a>
        </div>
      </div>

      <div className="flex flex-row items-center gap-1 text-xs">
        &copy; 2024 EUREKA! ITB 2024{' '}
        <span className="font-bold">The Physics Multiverse</span>
      </div>
    </div>
  );
};
