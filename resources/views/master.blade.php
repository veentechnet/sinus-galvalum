<!DOCTYPE html>
<html lang="id">

<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="csrf-token" content="{{ csrf_token() }}" />
    <meta http-equiv="X-UA-Compatible" content="ie=edge" />
    <link rel="icon" type=image/webp href="{{ url('images/logo.webp') }}" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Signika+Negative:wght@300;400;500;600;700&display=swap"
        rel="stylesheet" />
    <link href="{{ url('/bootstrap/css/bootstrap.min.css') }}" rel="stylesheet" />
    <link href="{{ url('/custom/style.css') }}" rel="stylesheet" />
    <script src="{{ url('/bootstrap/js/bootstrap.bundle.min.js') }}"></script>
    <title>Sistem Penjualan | Sinus Galvalum</title>
</head>

<body>
    @yield('content')
    {{-- @yield('extend_assets') --}}
</body>

</html>
