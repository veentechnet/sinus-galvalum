@extends('content')
@section('sub_content')
    @php
        $current_year = date('Y');
        $range_year = range(2020, $current_year);
    @endphp
    <div class="row gy-3">
        <div class="col-lg-3">
            <div class="form-group">
                <label for="select_store" class="form-label">Pilih Toko</label>
                <select class="form-select select_store" id="select_store" aria-label="Pilih Toko">
                    <option value="" selected>Semua Toko</option>
                </select>
            </div>
        </div>
        <div class="col-lg-2">
            <label class="form-label hidden-item d-none d-lg-block">Pilih Toko</label>
            <button type="button" class="btn btn-primary w-100">Terapkan</button>
        </div>
    </div>

    <div class="row gy-3">
        <div class="col-lg-2 col-6">
            <div class="form-group">
                <label for="select_month" class="form-label">Pilih Bulan</label>
                <select class="form-select" id="select_month" aria-label="Pilih Toko">
                    @php($months = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'])
                    @foreach ($months as $month)
                        <option value="{{ $month }}" @if (date('m') == $month) selected @endif>{{ $month }}</option>
                    @endforeach
                </select>
            </div>
        </div>
        <div class="col-lg-2 col-6">
            <div class="form-group">
                <label for="select_year" class="form-label">Pilih Tahun</label>
                <select class="form-select" id="select_year" aria-label="Pilih Toko">
                    @foreach ($range_year as $year)
                        <option value="{{ $year }}" @if ($current_year == $year) selected @endif>
                            {{ $year }}</option>
                    @endforeach
                </select>
            </div>
        </div>
        <div class="col-lg-2">
            <label class="form-label hidden-item d-none d-lg-block">Pilih Toko</label>
            <button type="button" class="btn btn-primary w-100">Terapkan</button>
        </div>
    </div>

    <div class="row gy-3">
        <div class="col-lg-2 col-6">
            <div class="form-group">
                <label for="select_year" class="form-label">Pilih Tahun</label>
                <select class="form-select" id="select_year" aria-label="Pilih Toko">
                    @foreach ($range_year as $year)
                        <option value="{{ $year }}" @if ($current_year == $year) selected @endif>
                            {{ $year }}</option>
                    @endforeach
                </select>
            </div>
        </div>
        <div class="col-lg-2 col-6">
            <label class="form-label hidden-item">Pilih Toko</label>
            <button type="button" class="btn btn-primary w-100">Terapkan</button>
        </div>
    </div>
@endsection

@section('extend_sub_assets')
    <script>
        get_stores();
    </script>
@endsection
