$.ajaxSetup({
    headers: {
        'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content')
    }
});

//Get Store
const get_stores = () => {
    $.ajax({
        url: '/admin/stores',
        type: 'GET',
        success: function (response) {
            response.data.forEach(item => {
                const option = document.createElement('option');
                option.value = item.id;
                option.text = item.name;
                document.querySelector('.select_store').appendChild(option);
            });
        },
        error: function (xhr) {
            document.querySelector('#global_error').classList.remove('d-none');
            document.querySelector('#detail_error').textContent = 'Failed Fetch Stores';
        }
    });
}
