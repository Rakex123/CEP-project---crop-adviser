import AuthForm from '../components/auth-form';

export default function SignupPage() {
  return (
    <div className="container flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center py-12">
      <AuthForm type="signup" />
    </div>
  );
}
