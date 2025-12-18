import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { mockContentApi } from '../../mocks/mockContentApi.js';
import { Button } from '../../components/common/Button.jsx';
import { Input } from '../../components/common/Input.jsx';
import { Select } from '../../components/common/Select.jsx';
import { Badge } from '../../components/common/Badge.jsx';
import { STRINGS } from '../../constants/strings.js';
import { ROUTES } from '../../constants/routes.js';
import { CONTENT_STATUS } from '../../mocks/mockData.js';
import { PERMISSIONS } from '../../constants/permissions.js';
import { usePermission } from '../../hooks/usePermission.js';
import './ContentFormPage.css';

export const ContentEditPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { hasPermission } = usePermission();
  const [formData, setFormData] = useState({
    title: '',
    body: '',
    status: CONTENT_STATUS.DRAFT,
  });
  const [originalContent, setOriginalContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const canPublish = hasPermission(PERMISSIONS.CONTENT_PUBLISH);
  const canArchive = hasPermission(PERMISSIONS.CONTENT_ARCHIVE);

  useEffect(() => {
    fetchContent();
  }, [id]);

  const fetchContent = async () => {
    try {
      setLoading(true);
      const content = await mockContentApi.getById(id);
      setOriginalContent(content);
      setFormData({
        title: content.title,
        body: content.body,
        status: content.status,
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);

    try {
      await mockContentApi.update(id, formData);
      navigate(ROUTES.CONTENT_LIST);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const statusOptions = [
    { value: CONTENT_STATUS.DRAFT, label: STRINGS.STATUS_DRAFT },
  ];

  if (canPublish) {
    statusOptions.push({ value: CONTENT_STATUS.PUBLISHED, label: STRINGS.STATUS_PUBLISHED });
  }

  if (canArchive) {
    statusOptions.push({ value: CONTENT_STATUS.ARCHIVED, label: STRINGS.STATUS_ARCHIVED });
  }

  if (loading) {
    return <div className="page-loading">{STRINGS.LOADING}</div>;
  }

  if (!originalContent) {
    return <div className="page-error">{STRINGS.ERROR_NOT_FOUND}</div>;
  }

  return (
    <div className="content-form-page">
      <div className="page-header">
        <h1>{STRINGS.CONTENT_EDIT}</h1>
      </div>

      <div className="content-meta">
        <div className="meta-item">
          <strong>{STRINGS.CONTENT_AUTHOR_LABEL}:</strong> {originalContent.author?.name}
        </div>
        <div className="meta-item">
          <strong>{STRINGS.CONTENT_VERSION_LABEL}:</strong> {originalContent.version}
        </div>
        <div className="meta-item">
          <strong>{STRINGS.CONTENT_CREATED_LABEL}:</strong> {new Date(originalContent.createdAt).toLocaleString()}
        </div>
        <div className="meta-item">
          <strong>{STRINGS.CONTENT_UPDATED_LABEL}:</strong> {new Date(originalContent.updatedAt).toLocaleString()}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="content-form">
        <Input
          label={STRINGS.CONTENT_TITLE_LABEL}
          value={formData.title}
          onChange={(e) => handleChange('title', e.target.value)}
          placeholder={STRINGS.CONTENT_TITLE_PLACEHOLDER}
          required
          disabled={saving}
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
            disabled={saving}
            rows={10}
          />
        </div>

        <Select
          label={STRINGS.CONTENT_STATUS_LABEL}
          value={formData.status}
          onChange={(e) => handleChange('status', e.target.value)}
          options={statusOptions}
          disabled={saving}
        />

        {error && <div className="form-error">{error}</div>}

        <div className="form-actions">
          <Button
            type="button"
            variant="secondary"
            onClick={() => navigate(ROUTES.CONTENT_LIST)}
            disabled={saving}
          >
            {STRINGS.ACTION_CANCEL}
          </Button>
          <Button type="submit" disabled={saving}>
            {saving ? STRINGS.SAVING : STRINGS.ACTION_SAVE}
          </Button>
        </div>
      </form>

      {originalContent.versions && originalContent.versions.length > 0 && (
        <div className="version-history">
          <h3>Version History</h3>
          <div className="versions-list">
            {originalContent.versions.map((version) => (
              <div key={version.version} className="version-item">
                <Badge>v{version.version}</Badge>
                <span>{new Date(version.updatedAt).toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
