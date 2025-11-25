import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { apiClient } from '../api/client';
import { Item, SubmissionRequest } from '../types';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { ErrorMessage } from '../components/common/ErrorMessage';
import { ItemDetail } from '../components/items/ItemDetail';
import { SubmissionForm } from '../components/forms/SubmissionForm';

export const ItemDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [item, setItem] = useState<Item | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    const fetchItem = async () => {
      if (!id) {
        setError('Invalid item id');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const data = await apiClient.getItem(parseInt(id, 10));
        setItem(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch item');
      } finally {
        setLoading(false);
      }
    };

    fetchItem();
  }, [id]);

  const handleSubmit = async (data: SubmissionRequest) => {
    if (!id) return;

    try {
      setSubmitting(true);
      setSubmitError(null);
      setSubmitSuccess(null);

      const response = await apiClient.submitItemRequest(parseInt(id, 10), data);
      // assuming response has a .message string
      setSubmitSuccess((response as any).message ?? 'Request submitted successfully');

      // scroll to success message if present
      setTimeout(() => {
        const el = document.querySelector('.success-message');
        if (el && typeof (el as HTMLElement).scrollIntoView === 'function') {
          (el as HTMLElement).scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Failed to submit request');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} onRetry={() => navigate('/')} />;
  if (!item) return <ErrorMessage message="Item not found" onRetry={() => navigate('/')} />;

  return (
    <div className="item-detail-page">
      <button onClick={() => navigate('/')} className="back-button">
        ← Back to Catalog
      </button>

      <ItemDetail item={item} />

      <div className="submission-section">
        <h2>Request This Item</h2>
        <p>Fill out the form below to submit your request for this item.</p>

        {submitSuccess && (
          <div className="success-message" role="status" aria-live="polite">
            <span className="success-icon">✓</span>
            <p>{submitSuccess}</p>
          </div>
        )}

        {submitError && (
          <ErrorMessage message={submitError} onRetry={() => { /* no-op or retry logic */ }} />
        )}

        {!submitSuccess && (
          <SubmissionForm onSubmit={handleSubmit} isLoading={submitting} />
        )}
      </div>
    </div>
  );
};
