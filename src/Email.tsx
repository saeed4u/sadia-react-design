import styled from "styled-components";
import { useState, type SubmitEvent, type ReactNode } from "react";

// Centers the card on the page, with a light gray page background
const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 90vh;
  background-color: #f7f8fa;
`;

// Card holding the sign-in form
const Card = styled.div`
  width: 450px;
  padding: 32px;
  border-radius: 20px;
  background-color: #ffffff;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.06);
`;

// Label for the first input (work email)
const Label = styled.p`
  margin: 0;
  font-weight: 600;
  font-size: 14px;
  color: #1f2937;
`;

// Having a label with a space above it
const LabelWithMargin = styled(Label)`
  margin-top: 20px;
`;

// Wraps an input so an icon can be positioned inside it
const InputWrapper = styled.div`
  position: relative;
  margin-top: 8px;
`;

// Icon placed on the left inside the input
const LeftIcon = styled.span`
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  color: #9ca3af;
  pointer-events: none;
`;

// Eye icon placed on the right inside the password input, toggles visibility
const RightIconButton = styled.button`
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  background: none;
  border: none;
  padding: 0;
  color: #9ca3af;
  cursor: pointer;
`;

// Styles all input fields
const Input = styled.input`
  width: 100%;
  box-sizing: border-box;
  padding: 12px 14px 12px 40px;
  border-radius: 10px;
  border: 1px solid #e5e7eb;
  font-size: 14px;
  outline: none;

  &:focus {
    border-color: #ff6600;
  }
`;

// Places the checkbox and "Forgot password?" on the same line
const Row = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 20px;
`;

// Keeps the checkbox and its text together
const CheckboxContainer = styled.label`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #4b5563;
  cursor: pointer;
`;

const Checkbox = styled.input`
  width: 16px;
  height: 16px;
  accent-color: #ff6600;
  cursor: pointer;
`;

const ForgotPassword = styled.button`
  font: inherit;
  font-size: 14px;
  color: #6b7280;
  background: none;
  border: none;
  padding: 0;
  text-decoration: none;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;

const ErrorText = styled.p`
  margin: 12px 0 0;
  font-size: 13px;
  color: #dc2626;
`;

// Styles the Sign In button
const SignInButton = styled.button`
  width: 100%;
  padding: 12px;
  margin-top: 24px;
  border-radius: 10px;
  background-color: #ff6600;
  color: white;
  font-size: 15px;
  font-weight: 600;
  border: none;
  cursor: pointer;

  /* Changing the button color when the mouse hovers over it */
  &:hover {
    background-color: #e65c00;
  }
`;

// Shared svg wrapper so each icon only needs to declare its paths
const IconBase = ({ children }: { children: ReactNode }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    {children}
  </svg>
);

// Mail icon shown inside the work email input
const MailIcon = () => (
  <IconBase>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </IconBase>
);

// Lock icon shown inside the password input
const LockIcon = () => (
  <IconBase>
    <rect x="4" y="10" width="16" height="10" rx="2" />
    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
  </IconBase>
);

// Eye icon shown when the password is hidden
const EyeIcon = () => (
  <IconBase>
    <path d="M1.5 12S5 5 12 5s10.5 7 10.5 7-3.5 7-10.5 7S1.5 12 1.5 12Z" />
    <circle cx="12" cy="12" r="3" />
  </IconBase>
);

// Eye icon shown when the password is visible
const EyeOffIcon = () => (
  <IconBase>
    <path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-7 0-10.5-7-10.5-7a19.4 19.4 0 0 1 4.22-5.36M9.9 4.24A10.4 10.4 0 0 1 12 5c7 0 10.5 7 10.5 7a19.5 19.5 0 0 1-2.22 3.22M14.12 14.12a3 3 0 1 1-4.24-4.24" />
    <path d="M1 1l22 22" />
  </IconBase>
);

function Email() {
  // Storing the email entered
  const [email, setEmail] = useState("");

  // Storing the password entered by the user
  const [password, setPassword] = useState("");

  // Keeping track of whether the Remember me checkbox is checked
  const [rememberMe, setRememberMe] = useState(false);

  // Keeping track of whether the password should be shown in plain text
  const [showPassword, setShowPassword] = useState(false);

  // Holding the current validation error, if any, so it can be shown inline
  const [error, setError] = useState<string | null>(null);

  // Runs on form submit (button click or pressing Enter in a field)
  // It checks that all the required fields have valid input before the user can proceed
  const handleSignIn = (event: SubmitEvent) => {
    event.preventDefault();

    // Check that both the email and password fields are filled in
    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    // Check that the email contains an '@' symbol
    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    // Check that the password is at least 8 characters long
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    // If all the fields are valid, then sign in would be successful
    setError(null);
    alert("Sign in successful!");
  };

  return (
    <Container>
      <Card as="form" onSubmit={handleSignIn}>
        <Label>Work Email</Label>

        {/* Input for the user's work email */}
        <InputWrapper>
          <LeftIcon>
            <MailIcon />
          </LeftIcon>
          <Input
            type="email"
            placeholder="name@company.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </InputWrapper>

        <LabelWithMargin>Password</LabelWithMargin>

        {/* Input for the user's password */}
        <InputWrapper>
          <LeftIcon>
            <LockIcon />
          </LeftIcon>
          <Input
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <RightIconButton
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOffIcon /> : <EyeIcon />}
          </RightIconButton>
        </InputWrapper>

        <Row>
          <CheckboxContainer>
            <Checkbox
              type="checkbox"
              checked={rememberMe}
              onChange={(event) => setRememberMe(event.target.checked)}
            />
            Remember me
          </CheckboxContainer>

          <ForgotPassword type="button">Forgot password?</ForgotPassword>
        </Row>

        {error && <ErrorText>{error}</ErrorText>}

        <SignInButton type="submit">Sign in</SignInButton>
      </Card>
    </Container>
  );
}

export default Email;
