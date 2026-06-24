import { Button, IconButton, Stack, Tooltip } from '@mui/material'
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined'
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import SendOutlinedIcon from '@mui/icons-material/SendOutlined'
import UndoOutlinedIcon from '@mui/icons-material/UndoOutlined'
import {
  canDirDeleteWorkflow,
  canDirValidateWorkflow,
  canEditWorkflow,
} from '../../utils/workflowHelpers'

function WorkflowActionButtons({
  item,
  user,
  isDir,
  isSousDir,
  onEdit,
  onSubmit,
  onValidate,
  onReject,
  onDelete,
}) {
  const canEdit = canEditWorkflow(item, user, isDir, isSousDir)
  const canValidate = canDirValidateWorkflow(item, user, isDir)
  const canDelete = canDirDeleteWorkflow(item, isDir)

  return (
    <Stack direction="row" spacing={0.75} justifyContent="flex-end" flexWrap="wrap" useFlexGap>
      {canEdit && (
        <Tooltip title="Modifier">
          <IconButton size="small" onClick={() => onEdit(item)}>
            <EditOutlinedIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      )}
      {isSousDir && item.statut === 'draft' && (
        <Button
          size="small"
          variant="outlined"
          color="warning"
          startIcon={<SendOutlinedIcon />}
          onClick={() => onSubmit(item)}
        >
          Soumettre
        </Button>
      )}
      {isDir && canValidate && (
        <Button
          size="small"
          variant="contained"
          color="success"
          startIcon={<CheckCircleOutlinedIcon />}
          onClick={() => onValidate(item)}
        >
          Valider
        </Button>
      )}
      {isDir && item.statut === 'submitted' && (
        <Tooltip title="Renvoyer en brouillon">
          <IconButton size="small" color="error" onClick={() => onReject(item)}>
            <UndoOutlinedIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      )}
      {isDir && canDelete && (
        <Button
          size="small"
          variant="outlined"
          color="error"
          startIcon={<DeleteOutlinedIcon />}
          onClick={() => onDelete(item)}
        >
          Supprimer
        </Button>
      )}
    </Stack>
  )
}

export default WorkflowActionButtons
