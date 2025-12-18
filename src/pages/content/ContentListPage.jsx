import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockContentApi } from '../../mocks/mockContentApi.js';
import { Button } from '../../components/common/Button.jsx';
import { Input } from '../../components/common/Input.jsx';
import { Select } from '../../components/common/Select.jsx';
import { Table } from '../../components/common/Table.jsx';
import { Badge } from '../../components/common/Badge.jsx';
import { Modal } from '../../components/common/Modal.jsx';
import { PermissionGate } from '../../components/common/PermissionGate.jsx';
import { STRINGS } from '../../constants/strings.js';
import { PERMISSIONS } from '../../constants/permissions.js';
import { ROUTES, buildRoute } from '../../constants/routes.js';
import { CONTENT_STATUS } from '../../mocks/mockData.js';
import './ContentListPage.css';

export const ContentListPage = () => {
  const navigate = useNavigate();
  const [content, setContent] = useState([]);
  const [filteredContent, setFilteredContent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, contentId: null });

  useEffect(() => {
    fetchContent();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [content, searchTerm, statusFilter]);

  const fetchContent = async () => {
    try {
      setLoading(true);
      const data = await mockContentApi.getAll();
      setContent(data);
    } catch (error) {
      console.error('Error fetching content:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...content];

    if (searchTerm) {
      filtered = filtered.filter(item =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.body.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter) {
      filtered = filtered.filter(item => item.status === statusFilter);
    }

    setFilteredContent(filtered);
  };

  const handleDelete = async () => {
    try {
      await mockContentApi.delete(deleteModal.contentId);
      setDeleteModal({ isOpen: false, contentId: null });
      fetchContent();
    } catch (error) {
      console.error('Error deleting content:', error);
      alert(error.message);
    }
  };

  const handlePublish = async (id) => {
    try {
      await mockContentApi.publish(id);
      fetchContent();
    } catch (error) {
      console.error('Error publishing content:', error);
      alert(error.message);
    }
  };

  const handleArchive = async (id) => {
    try {
      await mockContentApi.archive(id);
      fetchContent();
    } catch (error) {
      console.error('Error archiving content:', error);
      alert(error.message);
    }
  };

  const getStatusBadgeVariant = (status) => {
    switch (status) {
      case CONTENT_STATUS.PUBLISHED:
        return 'success';
      case CONTENT_STATUS.DRAFT:
        return 'warning';
      case CONTENT_STATUS.ARCHIVED:
        return 'default';
      default:
        return 'default';
    }
  };

  const columns = [
    {
      header: STRINGS.TABLE_TITLE,
      field: 'title',
      width: '30%',
    },
    {
      header: STRINGS.TABLE_STATUS,
      field: 'status',
      width: '15%',
      render: (row) => (
        <Badge variant={getStatusBadgeVariant(row.status)}>
          {row.status}
        </Badge>
      ),
    },
    {
      header: STRINGS.TABLE_AUTHOR,
      field: 'author',
      width: '20%',
      render: (row) => row.author?.name || 'Unknown',
    },
    {
      header: STRINGS.TABLE_DATE,
      field: 'updatedAt',
      width: '15%',
      render: (row) => new Date(row.updatedAt).toLocaleDateString(),
    },
    {
      header: STRINGS.TABLE_ACTIONS,
      width: '20%',
      render: (row) => (
        <div className="action-buttons-inline">
          <PermissionGate permission={PERMISSIONS.CONTENT_UPDATE}>
            <Button
              size="small"
              variant="secondary"
              onClick={(e) => {
                e.stopPropagation();
                navigate(buildRoute.contentEdit(row.id));
              }}
            >
              {STRINGS.ACTION_EDIT}
            </Button>
          </PermissionGate>

          <PermissionGate permission={PERMISSIONS.CONTENT_PUBLISH}>
            {row.status === CONTENT_STATUS.DRAFT && (
              <Button
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePublish(row.id);
                }}
              >
                {STRINGS.CONTENT_PUBLISH}
              </Button>
            )}
          </PermissionGate>

          <PermissionGate permission={PERMISSIONS.CONTENT_ARCHIVE}>
            {row.status === CONTENT_STATUS.PUBLISHED && (
              <Button
                size="small"
                variant="secondary"
                onClick={(e) => {
                  e.stopPropagation();
                  handleArchive(row.id);
                }}
              >
                {STRINGS.CONTENT_ARCHIVE}
              </Button>
            )}
          </PermissionGate>

          <PermissionGate permission={PERMISSIONS.CONTENT_DELETE}>
            <Button
              size="small"
              variant="danger"
              onClick={(e) => {
                e.stopPropagation();
                setDeleteModal({ isOpen: true, contentId: row.id });
              }}
            >
              {STRINGS.ACTION_DELETE}
            </Button>
          </PermissionGate>
        </div>
      ),
    },
  ];

  if (loading) {
    return <div className="page-loading">{STRINGS.LOADING}</div>;
  }

  return (
    <div className="content-list-page">
      <div className="page-header">
        <h1>{STRINGS.CONTENT_TITLE}</h1>
        <PermissionGate permission={PERMISSIONS.CONTENT_CREATE}>
          <Button onClick={() => navigate(ROUTES.CONTENT_CREATE)}>
            {STRINGS.CONTENT_CREATE}
          </Button>
        </PermissionGate>
      </div>

      <div className="page-filters">
        <Input
          placeholder={STRINGS.CONTENT_SEARCH_PLACEHOLDER}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <Select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          options={[
            { value: '', label: STRINGS.FILTER_ALL },
            { value: CONTENT_STATUS.PUBLISHED, label: STRINGS.STATUS_PUBLISHED },
            { value: CONTENT_STATUS.DRAFT, label: STRINGS.STATUS_DRAFT },
            { value: CONTENT_STATUS.ARCHIVED, label: STRINGS.STATUS_ARCHIVED },
          ]}
        />
      </div>

      <Table
        columns={columns}
        data={filteredContent}
        onRowClick={(row) => navigate(buildRoute.contentEdit(row.id))}
      />

      <Modal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, contentId: null })}
        title={STRINGS.CONTENT_DELETE}
        footer={
          <>
            <Button variant="secondary" onClick={() => setDeleteModal({ isOpen: false, contentId: null })}>
              {STRINGS.ACTION_CANCEL}
            </Button>
            <Button variant="danger" onClick={handleDelete}>
              {STRINGS.ACTION_DELETE}
            </Button>
          </>
        }
      >
        <p>{STRINGS.CONFIRM_DELETE}</p>
      </Modal>
    </div>
  );
};
