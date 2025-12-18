import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { mockUserApi } from '../../mocks/mockUserApi.js';
import { Button } from '../../components/common/Button.jsx';
import { Input } from '../../components/common/Input.jsx';
import { Select } from '../../components/common/Select.jsx';
import { STRINGS } from '../../constants/strings.js';
import { ROUTES } from '../../constants/routes.js';
import { ROLES, ROLE_NAMES } from '../../constants/permissions.js';
import './UserFormPage.css';

export const UserFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: ROLES.VIEWER,
    status: 'active',
    password: '',
  });
  const [loading, setLoading] = useState(isEditMode);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEditMode) {
      fetchUser();
    }
  }, [id]);

  const fetchUser = async () => {
    try {
      setLoading(true);
      const user = await mockUserApi.getById(id);
      setFormData({
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
        password: '', // Don't populate password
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
      if (isEditMode) {
        // Only include password if it was changed
        const updateData = { ...formData };
        if (!updateData.password) {
          delete updateData.password;
        }
        await mockUserApi.update(id, updateData);
      } else {
        await mockUserApi.create(formData);
      }
      navigate(ROUTES.USERS_LIST);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const roleOptions = [
    { value: ROLES.VIEWER, label: ROLE_NAMES[ROLES.VIEWER] },
    { value: ROLES.EDITOR, label: ROLE_NAMES[ROLES.EDITOR] },
    { value: ROLES.ADMIN, label: ROLE_NAMES[ROLES.ADMIN] },
    { value: ROLES.SUPER_ADMIN, label: ROLE_NAMES[ROLES.SUPER_ADMIN] },
  ];

  const statusOptions = [
    { value: 'active', label: STRINGS.USER_ACTIVE },
    { value: 'inactive', label: STRINGS.USER_INACTIVE },
  ];

  if (loading) {
    return <div className="page-loading">{STRINGS.LOADING}</div>;
  }

  return (
    <div className="user-form-page">
      <div className="page-header">
        <h1>{isEditMode ? STRINGS.USER_EDIT : STRINGS.USER_CREATE}</h1>
      </div>

      <form onSubmit={handleSubmit} className="user-form">
        <Input
          label={STRINGS.USER_NAME_LABEL}
          value={formData.name}
          onChange={(e) => handleChange('name', e.target.value)}
          placeholder={STRINGS.USER_NAME_PLACEHOLDER}
          required
          disabled={saving}
        />

        <Input
          label={STRINGS.USER_EMAIL_LABEL}
          type="email"
          value={formData.email}
          onChange={(e) => handleChange('email', e.target.value)}
          placeholder={STRINGS.USER_EMAIL_PLACEHOLDER}
          required
          disabled={saving}
        />

        <Input
          label={isEditMode ? 'New Password (leave blank to keep current)' : STRINGS.PASSWORD_LABEL}
          type="password"
          value={formData.password}
          onChange={(e) => handleChange('password', e.target.value)}
          placeholder={STRINGS.PASSWORD_PLACEHOLDER}
          required={!isEditMode}
          disabled={saving}
        />

        <Select
          label={STRINGS.USER_ROLE_LABEL}
          value={formData.role}
          onChange={(e) => handleChange('role', e.target.value)}
          options={roleOptions}
          disabled={saving}
        />

        <Select
          label={STRINGS.USER_STATUS_LABEL}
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
            onClick={() => navigate(ROUTES.USERS_LIST)}
            disabled={saving}
          >
            {STRINGS.ACTION_CANCEL}
          </Button>
          <Button type="submit" disabled={saving}>
            {saving ? STRINGS.SAVING : (isEditMode ? STRINGS.ACTION_SAVE : STRINGS.ACTION_CREATE)}
          </Button>
        </div>
      </form>
    </div>
  );
};
