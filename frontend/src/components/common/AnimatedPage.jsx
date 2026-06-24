import { motion } from 'framer-motion'
import { Box } from '@mui/material'

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
}

function AnimatedPage({ children, sx = {} }) {
  return (
    <Box
      component={motion.div}
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageVariants}
      transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
      sx={sx}
    >
      {children}
    </Box>
  )
}

export default AnimatedPage
