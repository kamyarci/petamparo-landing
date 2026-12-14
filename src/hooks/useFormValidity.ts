import { useState, type FormEvent } from "react";

export function useFormValidity() {
  const [isValid, setIsValid] = useState(false);

  function handleInput(event: FormEvent<HTMLFormElement>) {
    setIsValid(event.currentTarget.checkValidity());
  }

  return { isValid, handleInput };
}
