import React from 'react'
import Alert from '@mui/material/Alert';
const CompAlert = ({ open, message }) => {
    return (
        <div>
            <div>
                {open && (
                    <Alert
                        severity={message === 'Deleted successfully' ? 'error' : 'success'}
                        sx={{
                            position: 'fixed',
                            left: 16,
                            bottom: 16,
                            width: 'fit-content',
                            padding: '4px 8px',
                            zIndex: 1300
                        }}
                    >
                        {message}
                    </Alert>
                )}
            </div>
        </div>
    )
}

export default CompAlert
