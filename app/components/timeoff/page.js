import React from 'react'
import AdminNavbar from '../navbar'
import ResponsiveContent from '../ResponsiveContent'
import { Box } from '@mui/material'

const page = () => {
  return (
    <div>
        <AdminNavbar/>
        <ResponsiveContent>
          <Box sx={{ p: 3, minHeight: '100vh' }}>
            {/* Add your timeoff content here */}
          </Box>
        </ResponsiveContent>
    </div>
  )
}

export default page