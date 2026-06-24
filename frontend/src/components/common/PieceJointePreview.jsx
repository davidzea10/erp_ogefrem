import DownloadOutlinedIcon from '@mui/icons-material/DownloadOutlined'
import OpenInNewOutlinedIcon from '@mui/icons-material/OpenInNewOutlined'
import { Box, Button, Stack, Typography } from '@mui/material'
import { getFileExtension, getMediaUrl, isPdfFile, isTextPreviewable } from '../../utils/mediaUrl'

function PieceJointePreview({ url, title = 'Pièce jointe' }) {
  const fileUrl = getMediaUrl(url)
  if (!fileUrl) return null

  const ext = getFileExtension(fileUrl)
  const isImage = ['png', 'jpg', 'jpeg', 'webp', 'gif'].includes(ext)

  return (
    <Box sx={{ mt: 1 }}>
      <Typography variant="caption" color="text.secondary" fontWeight={600} display="block" gutterBottom>
        {title}
      </Typography>
      <Stack direction="row" spacing={1} mb={1.5}>
        <Button size="small" variant="contained" startIcon={<DownloadOutlinedIcon />} href={fileUrl} download target="_blank" rel="noopener noreferrer">
          Télécharger
        </Button>
        <Button size="small" variant="outlined" startIcon={<OpenInNewOutlinedIcon />} href={fileUrl} target="_blank" rel="noopener noreferrer">
          Ouvrir
        </Button>
      </Stack>
      {isPdfFile(fileUrl) && (
        <Box sx={{ border: 1, borderColor: 'divider', borderRadius: 2, overflow: 'hidden', height: 360 }}>
          <Box component="iframe" src={fileUrl} title={title} sx={{ width: '100%', height: '100%', border: 0 }} />
        </Box>
      )}
      {isImage && (
        <Box
          component="img"
          src={fileUrl}
          alt={title}
          sx={{ maxWidth: '100%', maxHeight: 280, borderRadius: 2, border: 1, borderColor: 'divider' }}
        />
      )}
      {!isPdfFile(fileUrl) && !isImage && !isTextPreviewable(fileUrl) && (
        <Typography variant="body2" color="text.secondary">
          Aperçu non disponible pour .{ext} — utilisez Télécharger ou Ouvrir.
        </Typography>
      )}
    </Box>
  )
}

export default PieceJointePreview
