import styled from "styled-components";
import { useState } from "react";

// Centering everything on the page
const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 90vh;
`;

// a card to hold the sign-in form
const Card = styled.div`
  width: 450px;
  height: 400px;
  padding: 20px;
  border-radius: 12px;
  border: 1px solid lightgray;
`;

// Label for the first input (work email)
const Label = styled.p`
  margin: 0;
`;

// having a label with a space above it
const LabelWithMargin = styled.p`
  margin-top: 20px;
`;

// Styles all input fields
const Input = styled.input`
  width: 400px;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid lightgray;
`;

// Places the checkbox and "Forgot Password?" on the same line
const Row = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
`;

// Keeps the checkbox and its text together
const CheckboxContainer = styled.div`
  display: flex;
  align-items: center;
`;

// Centers the button
const ButtonContainer = styled.div`
  display: flex;
  justify-content: center;
`;

// Styles the Sign In button
const SignInButton = styled.button`
  width: 400px;
  padding: 10px;
  margin-top: 20px;
  border-radius: 12px;
  background-color: #ff6600;
  color: white;
  border: none;
  cursor: pointer;

  /* Changing the button color when the mouse hovers over it */
  &:hover {
    background-color: #e65c00;
  }
`;

function Email() {
    // Storing the email entered
const [email, setEmail] = useState("");

// Storing the password entered by the user
const [password, setPassword] = useState("");

// Keeping track of whether the Remember me checkbox is checked
const [rememberMe, setRememberMe] = useState(false);

// this field runs when the user clicks the Sign In button
// It checks that all the required fields have valid input before the user can proceed
  const handleSignIn = () => {

    // Check that both the email and password fields are filled in
    if (!email || !password) {
      alert("Please fill in all fields.");
      return;
    }

    // Check that the email contains an '@' symbol
    if (!email.includes("@")) {
      alert("Please enter a valid email address.");
      return;
    }

    // Check that the password is at least 8 characters long
    if (password.length < 8) {
      alert("Password must be at least 8 characters.");
      return;
    }

    // If all the fields are valid, then sign in would be successful
    alert("Sign in successful!");
  };
  return (
    <Container>
      <Card>
        <Label>Work Email</Label>

        {/* Input for the user's work email */}
        <Input
          type="email"
          placeholder="name@company.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />

        <LabelWithMargin>Password</LabelWithMargin>

        {/* Input for the user's password */}
        <Input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        <Row>
          <CheckboxContainer>
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(event) => setRememberMe(event.target.checked)}
              style={{ marginRight: "8px" }}
            />
            Remember me
          </CheckboxContainer>

          <p>Forgot Password?</p>
        </Row>

        <ButtonContainer>
          <SignInButton onClick={handleSignIn}>
            Sign In
          </SignInButton>
        </ButtonContainer>
      </Card>
    </Container>
  );
}

export default Email;
