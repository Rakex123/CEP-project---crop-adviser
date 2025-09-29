import AuthForm from '../components/auth-form';

export default function LoginPage() {
  return (
    <div className="container flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center py-12">
      <AuthForm type="login" />
    </div>
  );
}
