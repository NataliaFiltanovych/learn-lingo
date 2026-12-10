import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { type Teacher } from "../../types/teacher";
import {
  bookingSchema,
  type BookingFormValues,
  LEARNING_REASONS,
} from "../BookingForm/bookingSchema";
import styles from "./BookingForm.module.css";

interface BookingFormProps {
  teacher: Teacher;
  onSuccessClose: () => void;
}

export const BookingForm: React.FC<BookingFormProps> = ({
  teacher,
  onSuccessClose,
}) => {
  const [submittedData, setSubmittedData] = useState<BookingFormValues | null>(
    null
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BookingFormValues>({
    resolver: yupResolver(bookingSchema),
    defaultValues: {
      reason: LEARNING_REASONS[0],
      fullName: "",
      email: "",
      phone: "",
    },
  });

  const onSubmit = (data: BookingFormValues) => {
    setSubmittedData(data);
  };

  if (submittedData) {
    return (
      <div className={styles.successBox}>
        <p className={styles.successTitle}>Trial lesson requested!</p>
        <p className={styles.successText}>
          We have received your request for a lesson with{" "}
          <strong>
            {teacher.name} {teacher.surname}
          </strong>{" "}
          ({submittedData.reason}).
        </p>
        <button
          type="button"
          className={styles.submitBtn}
          onClick={onSuccessClose}
        >
          Done
        </button>
      </div>
    );
  }

  return (
    <>
      <div className={styles.teacherInfo}>
        <img
          src={teacher.avatar_url}
          alt={`${teacher.name} ${teacher.surname}`}
          className={styles.avatar}
        />
        <div>
          <p className={styles.teacherLabel}>Your teacher</p>
          <p className={styles.teacherName}>
            {teacher.name} {teacher.surname}
          </p>
        </div>
      </div>

      <form
        className={styles.form}
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <fieldset className={styles.fieldset}>
          <legend className={styles.legend}>
            What is your main reason for learning English?
          </legend>
          <div className={styles.radioGroup}>
            {LEARNING_REASONS.map((item) => (
              <label key={item} className={styles.radioLabel}>
                <input
                  type="radio"
                  value={item}
                  {...register("reason")}
                  className={styles.radioInput}
                />
                <span className={styles.customRadio} />
                <span>{item}</span>
              </label>
            ))}
          </div>
          {errors.reason && (
            <p className={styles.errorText}>{errors.reason.message}</p>
          )}
        </fieldset>

        <div className={styles.inputsGroup}>
          <div>
            <input
              type="text"
              placeholder="Full Name"
              {...register("fullName")}
              className={styles.input}
            />
            {errors.fullName && (
              <p className={styles.errorText}>{errors.fullName.message}</p>
            )}
          </div>

          <div>
            <input
              type="email"
              placeholder="Email"
              {...register("email")}
              className={styles.input}
            />
            {errors.email && (
              <p className={styles.errorText}>{errors.email.message}</p>
            )}
          </div>

          <div>
            <input
              type="tel"
              placeholder="Phone number"
              {...register("phone")}
              className={styles.input}
            />
            {errors.phone && (
              <p className={styles.errorText}>{errors.phone.message}</p>
            )}
          </div>
        </div>

        <button type="submit" className={styles.submitBtn}>
          Book
        </button>
      </form>
    </>
  );
};
