interface ForgotPasswordEmailTemplateProps {
  code: string;
}

export const ForgotPasswordEmailTemplate = (
  props: ForgotPasswordEmailTemplateProps,
) => {
  return (
    <div
      style={{
        display: 'flex',
        padding: '4rem',
        flexDirection: 'column',
        gap: '3rem',
        backgroundColor: '#121212',
        color: '#ffffff',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h1
            style={{
              fontSize: '3rem',
              lineHeight: 1,
              fontWeight: 700,
            }}
          >
            Forgot Password
          </h1>

          <h3 style={{ textWrap: 'pretty' }}>
            It seems like you lost your way, here is your emergency code. Please
            always keep it secret.
          </h3>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          {props.code.split('').map((letter) => (
            <div
              key={letter}
              style={{
                padding: '1rem',
                borderRadius: '0.5rem',
                borderWidth: '1px',
                fontSize: '1.875rem',
                lineHeight: '2.25rem',
                fontWeight: 700,
                boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
              }}
            >
              {letter}
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '0.25rem', alignItems: 'center' }}>
          <span className="font-bold">Need more help?</span>{' '}
          <a
            href="https://instagram.com/eurekaitb"
            style={{ textDecoration: 'underline', textUnderlineOffset: '2px' }}
          >
            Please contact us.
          </a>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          gap: '0.25rem',
          alignItems: 'center',
          fontSize: '0.75rem',
          lineHeight: '1rem',
        }}
      >
        &copy; 2024 EUREKA! ITB 2024{' '}
        <span style={{ fontWeight: 700 }}>The Physics Multiverse</span>
      </div>
    </div>
  );
};
