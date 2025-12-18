import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockContentApi } from '../../mocks/mockContentApi.js';
import { Button } from '../../components/common/Button.jsx';
import { Input } from '../../components/common/Input.jsx';
import { Select } from '../../components/common/Select.jsx';
import { STRINGS } from '../../constants/strings.js';
import { ROUTES } from '../../constants/routes.js';
import { CONTENT_STATUS } from '../../mocks/mockData.js';
import { PERMISSIONS } from '../../constants/permissions.js';
import { usePermission } from '../../hooks/usePermission.js';
import './ContentFormPage.css';

export const ContentCreatePage = () => {
  const navigate = useNavigate();
  const { hasPermission } = usePermission();
  const [formData, setFormData] = useState({
    title: '',
    body: '',
    status: CONTENT_STATUS.DRAFT,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const canPublish = hasPermission(PERMISSIONS.CONTENT_PUBLISH);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await mockContentApi.create(formData);
      navigate(ROUTES.CONTENT_LIST);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const statusOptions = [
    { value: CONTENT_STATUS.DRAFT, label: STRINGS.STATUS_DRAFT },
  ];

  if (canPublish) {
    statusOptions.push({ value: CONTENT_STATUS.PUBLISHED, label: STRINGS.STATUS_PUBLISHED });
  }

  return (
    <div className="content-form-page">
      <div className="page-header">
        <h1>{STRINGS.CONTENT_CREATE}</h1>
      </div>

      <form onSubmit={handleSubmit} className="content-form">
        <Input
          label={STRINGS.CONTENT_TITLE_LABEL}
          value={formData.title}
          onChange={(e) => handleChange('title', e.target.value)}
          placeholder={STRINGS.CONTENT_TITLE_PLACEHOLDER}
          required
          disabled={loading}
        />

        <div className="input-group">
          <label className="input-label">
            {STRINGS.CONTENT_BODY_LABEL}
            <span className="required">*</span>
          </label>
          <textarea
            className="textarea"
            value={formData.body}
            onChange={(e) => handleChange('body', e.target.value)}
            placeholder={STRINGS.CONTENT_BODY_PLACEHOLDER}
            required
            disabled={loading}
            rows={10}
          />
        </div>

        <Select
          label={STRINGS.CONTENT_STATUS_LABEL}
          value={formData.status}
          onChange={(e) => handleChange('status', e.target.value)}
          options={statusOptions}
          disabled={loading}
        />

        {error && <div className="form-error">{error}</div>}

        <div className="form-actions">
          <Button
            type="button"
            variant="secondary"
            onClick={() => navigate(ROUTES.CONTENT_LIST)}
            disabled={loading}
          >
            {STRINGS.ACTION_CANCEL}
          </Button>
          <Button type="submit" disabled={loading}>
            {loading ? STRINGS.SAVING : STRINGS.ACTION_CREATE}
          </Button>
        </div>
      </form>
    </div>
  );
};
