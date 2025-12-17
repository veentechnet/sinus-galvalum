{{-- @extends('master')

@section('content')
    <nav class="navbar navbar-expand-lg bg-body-tertiary shadow">
        <div class="container py-2">
            <a class="navbar-brand me-5" href="{{ url('/admin/dashboard') }}">
                <img src="{{ url('/images/logo.webp') }}" data-src="{{ url('/images/logo.webp') }}" alt="Sinus Galvalum"
                    loading="lazy" width="50" />
            </a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown"
                aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNavDropdown">
                <ul class="navbar-nav">
                    <li class="nav-item">
                        <a class="nav-link active-link" aria-current="page" href="#">Dashboard</a>
                    </li>
                    <li class="nav-item dropdown">
                        <a class="nav-link dropdown-toggle" href="#" role="button"
                            data-bs-toggle="dropdown" aria-expanded="false">
                            Laporan
                        </a>
                        <ul class="dropdown-menu">
                            <li><a class="dropdown-item" href="#">Transaksi</a></li>
                            <li><a class="dropdown-item" href="#">Pengeluaran</a></li>
                            <li><a class="dropdown-item" href="#">Produk Keluar</a></li>
                        </ul>
                    </li>
                </ul>
            </div>
        </div>
    </nav>

    <main class="container py-5">
        <div class="alert alert-danger alert-dismissible fade show d-none" role="alert" id="global_error">
            <strong>Oops!</strong> Terjadi Kesalahan Sistem. <i id="detail_error"></i>
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
        @yield('sub_content')
    </main>
@endsection

@section('extend_assets')
    <script src="{{ url('/custom/jquery.min.js') }}"></script>
    <script src="{{ url('/custom/customize.js') }}"></script>
    <script src="{{ url('/custom/api.js') }}"></script>
    @yield('extend_sub_assets')
@endsection --}}
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <link rel="icon" type=image/webp href="{{ url('images/logo.webp') }}">
    <title>POS | Sinus Galvalum</title>
    @viteReactRefresh
    @vite('resources/ts/main.tsx')
</head>

<body>
    <div id="root"></div>
</body>

</html>