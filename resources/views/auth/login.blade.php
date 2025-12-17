@extends('master')

@section('content')
    <div class="login-bg">
        <div class="container pt-12">
            <div class="row">
                <div class="col-lg-4 offset-lg-4">
                    <div class="card p-2 rounded-4 border-0 shadow bg-white">
                        <div class="card-body">
                            <img src="{{ url('images/logo.webp') }}" alt="Sinus Galvalum" width="100"
                                class="img-fluid mb-3 mx-auto d-block" />
                            <h3 align="center" class="mb-4">Sistem Penjualan</h3>
                            @if ($errors->any())
                                <div class="alert alert-danger alert-dismissible" role="alert">
                                    <div>
                                        @foreach ($errors->all() as $error)
                                            {{ $error }}
                                        @endforeach
                                    </div>
                                    <button type="button" class="btn-close" data-bs-dismiss="alert"
                                        aria-label="Close"></button>
                                </div>
                            @endif
                            <form action="{{ url('login') }}" method="post" id="form_login">
                                @csrf
                                <input type="hidden" name="captcha_token" id="captcha_token" />
                                <div class="mb-3">
                                    <label for="level" class="form-label">Level</label>
                                    <select name="level" class="form-select shadow-sm" aria-label="select role"
                                        id="level" required>
                                        <option value="" selected disabled>Pilih Level</option>
                                        <option value="admin" @selected(old('level') == 'admin')>Admin</option>
                                        <option value="cashier" @selected(old('level') == 'cashier')>Kasir</option>
                                    </select>
                                </div>
                                <div class="mb-3">
                                    <label for="email" class="form-label">Email</label>
                                    <input type="email" name="email" class="form-control shadow-sm" id="email"
                                        value="{{ old('email') }}" placeholder="Email" min="1" max="100"
                                        required />
                                </div>
                                <label for="password" class="form-label">Password</label>
                                <div class="input-group mb-4 shadow-sm">
                                    <input type="password" name="password" class="form-control" id="password"
                                        placeholder="Password" min="1" max="255" required />
                                    <span class="input-group-text" id="show_password" onclick="show_password(this)"><svg
                                            xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                                            fill="currentColor" class="bi bi-eye-fill" viewBox="0 0 16 16">
                                            <path d="M10.5 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z" />
                                            <path
                                                d="M0 8s3-5.5 8-5.5S16 8 16 8s-3 5.5-8 5.5S0 8 0 8zm8 3.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z" />
                                        </svg></span>
                                </div>
                                <button type="submit" id="submit_login" class="btn btn-primary w-100 shadow-sm">
                                    <span class="spinner-grow spinner-grow-sm me-3 d-none" role="status"
                                        aria-hidden="true"></span>
                                    Login
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
@endsection

@section('extend_assets')
    <script src="{{ url('/custom/customize.js') }}"></script>
@endsection
