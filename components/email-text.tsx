// An email address that, when it has to wrap, breaks before the @ instead of
// splitting a word ("hellopgarciadesign / @gmail.com", never "gmail.co / m").
export function EmailText({ email }: { email: string }) {
  const at = email.indexOf('@');
  if (at === -1) return <>{email}</>;
  return (
    <>
      {email.slice(0, at)}
      <wbr />
      {email.slice(at)}
    </>
  );
}
