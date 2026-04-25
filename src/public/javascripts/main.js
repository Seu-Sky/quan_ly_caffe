
function confirmDelete(id, name) {
    Swal.fire({
        title: 'Bạn chắc chắn chứ?',
        text: `Món "${name}" sẽ bị xóa vĩnh viễn khỏi thực đơn!`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#1fab10',
        cancelButtonColor: '#e60c0c',
        confirmButtonText: 'Đồng ý',
        cancelButtonText: 'Hủy bỏ',
        reverseButtons: true,
        background: '#fff',
        borderRadius: '1.25rem'
    }).then((result) => {
        if (result.isConfirmed) {
            Swal.fire({
                title: 'Đang xử lý...',
                allowOutsideClick: false,
                didOpen: () => { Swal.showLoading(); }
            });
            window.location.href = '/menu/delete/' + id + '?deleted=true';
        }
    });
}

// tim kiếm món ăn theo tên
function filterMenu() {
    const input = document.getElementById('searchInput');
    const filter = input.value.toLowerCase();
    const items = document.getElementsByClassName('menu-item');

    for (let i = 0; i < items.length; i++) {
        const name = items[i].querySelector('.item-name').innerText.toLowerCase();
        if (name.includes(filter)) {
            items[i].style.display = "";
        } else {
            items[i].style.display = "none";
        }
    }
}

//lọc món ăn theo category
function filterCategory(category) {
    const items = document.getElementsByClassName('menu-item');
    const buttons = document.getElementsByClassName('category-btn');
    for (let btn of buttons) {
        btn.classList.remove('bg-amber-900', 'text-white', 'shadow-md');
        btn.classList.add('bg-white', 'text-stone-700', 'border-stone-300');
    }
    const currentBtn = window.event.currentTarget;
    currentBtn.classList.remove('bg-white', 'text-stone-700', 'border-stone-300');
    currentBtn.classList.add('bg-amber-900', 'text-white', 'shadow-md');

    for (let i = 0; i < items.length; i++) {
        const itemCategory = items[i].getAttribute('data-category');
        if (category === 'all' || itemCategory === category) {
            items[i].style.display = "";
        } else {
            items[i].style.display = "none";
        }
    }
}

// hiển thị sau khi xóa thành công
document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has('deleted')) {
        const Toast = Swal.mixin({
            toast: true,
            position: 'top-end',
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true
        });

        Swal.fire({
        title: "Đã xóa món ăn!",
        icon: "success",
        confirmButtonColor: '#1fab10',
        
        draggable: true
        });
        
        // nó làm sạch url
        window.history.replaceState({}, document.title, window.location.pathname);
    }
});