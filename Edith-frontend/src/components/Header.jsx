import React from 'react';
import { Bell, Search, User } from 'lucide-react';

const Header = () => {
    return (null
        // <header style={{
        //     display: 'flex',
        //     justifyContent: 'space-between',
        //     alignItems: 'center',
        //     marginBottom: '2rem',
        //     padding: '0.5rem 0'
        // }}>
        //     <div className="glass-panel" style={{
        //         display: 'flex',
        //         alignItems: 'center',
        //         padding: '0.5rem 1rem',
        //         width: '300px',
        //         gap: '0.5rem'
        //     }}>
        //         <Search size={18} color="var(--color-text-muted)" />
        //         <input
        //             type="text"
        //             placeholder="Search patients or scans..."
        //             style={{
        //                 background: 'transparent',
        //                 border: 'none',
        //                 color: 'white',
        //                 width: '100%',
        //                 outline: 'none'
        //             }}
        //         />
        //     </div>

        //     <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        //         {/* <button className="glass-panel" style={{
        //             padding: '0.6rem',
        //             cursor: 'pointer',
        //             display: 'flex',
        //             alignItems: 'center',
        //             justifyContent: 'center',
        //             position: 'relative'
        //         }}>
        //             <Bell size={20} />
        //             <span style={{
        //                 position: 'absolute',
        //                 top: '-2px',
        //                 right: '-2px',
        //                 width: '8px',
        //                 height: '8px',
        //                 background: 'var(--color-danger)',
        //                 borderRadius: '50%'
        //             }}></span>
        //         </button> */}

        //         <div className="glass-panel" style={{
        //             display: 'flex',
        //             alignItems: 'center',
        //             gap: '0.75rem',
        //             padding: '0.5rem 1rem',
        //             cursor: 'pointer'
        //         }}>
        //             <div style={{
        //                 width: '32px',
        //                 height: '32px',
        //                 background: 'linear-gradient(to right, #4f46e5, #06b6d4)',
        //                 borderRadius: '50%',
        //                 display: 'flex',
        //                 alignItems: 'center',
        //                 justifyContent: 'center'
        //             }}>
        //                 <User size={16} color="white" />
        //             </div>
        //             <div style={{ display: 'flex', flexDirection: 'column' }}>
        //                 {/* <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>Dr. Peter</span> */}
        //                 {/* <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Radiologist</span> */}
        //             </div>
        //         </div>
        //     </div>
        // </header>
    );
};

export default Header;
