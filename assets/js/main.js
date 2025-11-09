document.addEventListener('DOMContentLoaded', () => {
    const toggleButton = document.getElementById('systemToggle');

    if (toggleButton) {
        toggleButton.addEventListener('click', () => {
            // สลับคลาส 'active' และ 'inactive'
            const isActive = toggleButton.classList.toggle('active');

            // อัปเดต UI ตามสถานะ
            if (isActive) {
                // สถานะ: ON (Blue Glow)
                toggleButton.classList.remove('inactive');
                toggleButton.querySelector('.status-label').textContent = 'SYSTEM ACTIVE';
                toggleButton.querySelector('i').classList.add('fa-bolt'); // ใช้ไอคอนสายฟ้า
                toggleButton.querySelector('i').classList.remove('fa-power-off');
                console.log('System is now ACTIVE');
            } else {
                // สถานะ: OFF (Red Warning)
                toggleButton.classList.add('inactive');
                toggleButton.querySelector('.status-label').textContent = 'SYSTEM INACTIVE';
                toggleButton.querySelector('i').classList.add('fa-power-off'); // ใช้ไอคอนปิดเครื่อง
                toggleButton.querySelector('i').classList.remove('fa-bolt');
                console.log('System is now INACTIVE');
            }
        });
    }
});