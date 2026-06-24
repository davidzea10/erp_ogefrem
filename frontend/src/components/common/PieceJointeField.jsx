import AttachFileOutlinedIcon from '@mui/icons-material/AttachFileOutlined'
import { Alert, Button, Stack, Typography } from '@mui/material'
import { PIECE_JOINTE_ACCEPT } from '../../utils/formDataHelpers'
import { getMediaUrl } from '../../utils/mediaUrl'

function PieceJointeField({
  file,
  onFileChange,
  existingUrl,
  disabled = false,
  label = 'Pièce jointe (PDF, Word, image)',
}) {
  const existing = getMediaUrl(existingUrl)

  return (
    <Stack spacing={1}>
      <Typography variant="subtitle2" fontWeight={600}>
        {label}
      </Typography>
      <Typography variant="caption" color="text.secondary">
        Formats acceptés : PDF, Word (.doc, .docx), PNG, JPG, WEBP, GIF — max. recommandé 10 Mo
      </Typography>
      {!disabled && (
        <Button
          variant="outlined"
          component="label"
          startIcon={<AttachFileOutlinedIcon />}
          sx={{ alignSelf: 'flex-start' }}
        >
          {file ? file.name : existing ? 'Remplacer le fichier' : 'Joindre un fichier'}
          <input
            type="file"
            hidden
            accept={PIECE_JOINTE_ACCEPT}
            onChange={(e) => onFileChange(e.target.files?.[0] || null)}
          />
        </Button>
      )}
      {existing && !file && (
        <Button size="small" href={existing} target="_blank" rel="noopener noreferrer" sx={{ alignSelf: 'flex-start' }}>
          Voir le fichier actuel
        </Button>
      )}
      {file && (
        <Alert severity="info" sx={{ py: 0.5 }}>
          Fichier sélectionné : <strong>{file.name}</strong>
        </Alert>
      )}
    </Stack>
  )
}

export default PieceJointeField
