import { useEffect } from "react";
import { Button, TextField } from "@mui/material";
import { useForm } from "react-hook-form";
import type { User } from "../types/Users";

interface Props {
  onSubmit: (data: User) => void;
  selectedUser?: User | null;
  loading?: boolean;
}

export default function UserForm({ onSubmit, selectedUser, loading }: Props) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<User>({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
    },
  });

  useEffect(() => {
    if (selectedUser) {
      reset(selectedUser);
    } else {
      reset({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
      });
    }
  }, [selectedUser, reset]);

  const submitHandler = (data: User) => {
    onSubmit(data);
    reset(); 
  };

  return (
    <form
      onSubmit={handleSubmit(submitHandler)}
      autoComplete="off"
      style={{
        maxWidth: "420px",
        margin: "0 auto",
      
        padding: "28px",
        borderRadius: "18px",
        backgroundColor: "#ffffff",
        boxShadow: "0 12px 32px rgba(0,0,0,0.12)",
        display: "flex",
        flexDirection: "column",
        gap: "16px",
      }}
    >
      {/* FIRST NAME */}
      <TextField
        label="First Name"
        size="small"
        fullWidth
        error={!!errors.firstName}
        helperText={errors.firstName?.message}
        InputProps={{
          sx: {
            borderRadius: "30px",
            backgroundColor: "#f9fafb",
          },
        }}
        {...register("firstName", {
          required: "First Name is required",
          pattern: {
            value: /^[A-Za-z\s]+$/,
            message: "Only letters are allowed",
          },
          minLength: {
            value: 2,
            message: "Minimum 2 characters required",
          },
        })}
      />

      {/* LAST NAME */}
      <TextField
        label="Last Name"
        size="small"
        fullWidth
        error={!!errors.lastName}
        helperText={errors.lastName?.message}
        InputProps={{
          sx: {
            borderRadius: "30px",
            backgroundColor: "#f9fafb",
          },
        }}
        {...register("lastName", {
          required: "Last Name is required",
          pattern: {
            value: /^[A-Za-z\s]+$/,
            message: "Only letters are allowed",
          },
          minLength: {
            value: 2,
            message: "Minimum 2 characters required",
          },
        })}
      />

      {/* EMAIL */}
      <TextField
        label="Email Address"
        size="small"
        fullWidth
        error={!!errors.email}
        helperText={errors.email?.message}
        InputProps={{
          sx: {
            borderRadius: "30px",
            backgroundColor: "#f9fafb",
          },
        }}
        {...register("email", {
          required: "Email is required",
          pattern: {
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: "Enter a valid email address",
          },
        })}
      />

      {/* PHONE */}
      <TextField
        label="Phone Number"
        size="small"
        fullWidth
        error={!!errors.phone}
        helperText={errors.phone?.message}
        InputProps={{
          sx: {
            borderRadius: "30px",
            backgroundColor: "#f9fafb",
          },
        }}
        {...register("phone", {
          required: "Phone number is required",
          pattern: {
            value: /^[0-9]{10}$/,
            message: "Phone number must be exactly 10 digits",
          },
        })}
      />

      {/* BUTTON */}
      <Button
        type="submit"
        variant="contained"
        disabled={loading}
        sx={{
          borderRadius: "30px",
          padding: "10px",
          mt: 1,
          textTransform: "none",
          fontSize: "15px",
        }}
      >
        {loading
          ? "Saving..."
          : selectedUser
          ? "Update User"
          : "Add User"}
      </Button>
    </form>
  );
}
