import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { submitContactForm, ContactFormData } from '../services/api';
import { updateField, resetForm } from '../store/slices/formSlice';

export const useContactForm = () => {
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (formData: ContactFormData) => {
    try {
      setIsLoading(true);
      setError(null);
      await submitContactForm(formData);
      dispatch(resetForm());
    } catch (err) {
      setError('Failed to submit form. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFieldChange = (field: keyof ContactFormData, value: string) => {
    dispatch(updateField({ field, value }));
  };

  return {
    isLoading,
    error,
    handleSubmit,
    handleFieldChange,
  };
};
