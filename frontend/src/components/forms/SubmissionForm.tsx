import React, { useState } from 'react';
import { SubmissionRequest } from '../../types';

interface SubmissionFormProps {
  onSubmit: (data: SubmissionRequest) => Promise<void>;
  isLoading: boolean;
}

export const SubmissionForm: React.FC<SubmissionFormProps> = ({ 
  onSubmit, 
  isLoading 
}) => {
  const [formData, setFormData] = useState<SubmissionRequest>({
    name: '',
    email: '',
    message: '',
  });

  const [errors, setErrors] = useState<Partial<SubmissionRequest>>({});

  const validate = (): boolean => {
    const newErrors: Partial<SubmissionRequest> = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = 'Please enter a valid email';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    else if (formData.message.trim().length < 10)
      newErrors.message = 'Message must be at least 10 characters';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) await onSubmit(formData);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="submission-form">
      {/* form content */}
    </form>
  );
};
