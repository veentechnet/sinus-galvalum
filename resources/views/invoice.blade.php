<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
    <link rel="icon" type=image/webp href="{{ url('images/logo.webp') }}">
    <link href="https://fonts.googleapis.com/css2?family=Signika+Negative:wght@300;400;500;600;700&display=swap"
        rel="stylesheet">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/flowbite/1.6.3/flowbite.min.css" rel="stylesheet" />
    <script src="https://cdn.tailwindcss.com"></script>
    <title>Invoice</title>
    <style>
        * {
            font-family: 'Signika Negative', sans-serif;
            color: black;
        }
    </style>
</head>
<body onload="window.print()">
    <div class="grid grid-cols-2 gap-5 py-5">
        <div>
            <div class="flex mb-4">
                <img src="{{ url('images/logo.webp') }}" class="flex-none w-20" alt="Sinus Galvalum" />
                <div class="flex-none ml-5">
                    <h1 class="text-xl font-bold">SINUS GALVALUM</h1>
                    <h1 class="text-xl font-bold">Distributor Galvalum</h1>
                </div>
            </div>
            @if ($transaction->store_id == 1)
                <p class="text-sm">
                    Outlet Malang: Jl. Adi Mulya 27, Watudakon, Kendalpayak, Pakisaji, Malang
                </p>
                <p class="text-sm">
                    No. Telp/WA: (+62) 823-2012-1998
                </p>
                <p class="text-sm">
                    Facebook: Sinus Galvalum Kendalpayak</span>
                </p>
            @elseif($transaction->store_id == 2)
                <p class="text-sm">
                    Outlet Bangkalan: Jl. Poter Selatan, Tanah Merah, Bangkalan, Madura <br>
                    <i>No. Telp/WA: (+62) 822-3111-3383</i> &nbsp; &nbsp; &nbsp; <span><i>Facebook: Sinus Galvalum
                            Kendalpayak</i></span>
                </p>
            @endif
        </div>
        <div>
            <table class="w-full text-lg font-medium">
                <tr>
                    <td>No. Transaksi</td>
                    <td>:</td>
                    <td>{{ $transaction->id }}</td>
                </tr>
                <tr>
                    <td>Tanggal</td>
                    <td>:</td>
                    <td>{{ date('d-m-Y H:i:s', strtotime($transaction->date)) }}</td>
                </tr>
                <tr>
                    <td>Kasir</td>
                    <td>:</td>
                    <td>{{ $transaction->user->name }}</td>
                </tr>
            </table>
        </div>
    </div>
    <h1 class="text-lg font-bold border-b border-t py-3" align="center">INVOICE</h1>
    <div class="relative overflow-x-auto">
        <table class="w-full text-lg">
            <thead>
                <tr class="bg-white border-b">
                    <th scope="col" class="py-3 border-r">
                        No
                    </th>
                    <th scope="col" class="py-3 border-r">
                        Kode
                    </th>
                    <th scope="col" class="py-3 border-r">
                        Nama
                    </th>
                    <th scope="col" class="py-3 border-r">
                        Jumlah
                    </th>
                    <th scope="col" class="py-3 border-r">
                        Harga
                    </th>
                    <th scope="col" class="py-3 border-r">
                        Sub Total
                    </th>
                </tr>
            </thead>
            <tbody>
                @foreach ($transaction->detail as $no => $item)
                    <tr class="bg-white border-b">
                        <td class="py-3 text-center border-r">{{ $no + 1 }}</td>
                        <td class="py-3 border-r pl-4">{{ $item->code }}</td>
                        <td class="py-3 border-r pl-4">{{ $item->product }}</td>
                        <td class="py-3 text-right border-r pr-4">{{ $item->quantity }}</td>
                        <td class="py-3 text-right border-r pr-4">Rp {{ number_format($item->price, 2, ',', '.') }}</td>
                        <td class="py-3 text-right border-r pr-4">Rp
                            {{ number_format($item->quantity * $item->price, 2, ',', '.') }}</td>
                    </tr>
                @endforeach
                <tr class="bg-white border-b">
                    <th colspan="5" class="py-3 text-right border-r pr-4 font-semibold">Total</th>
                    <th class="py-3 text-right border-r pr-4 font-semibold">Rp
                        {{ number_format($transaction->total_price - $transaction->shipment, 2, ',', '.') }}</th>
                </tr>
                <tr class="bg-white border-b">
                    <th colspan="5" class="py-3 text-right border-r pr-4 font-semibold">Ongkos Kirim</th>
                    <th class="py-3 text-right border-r pr-4 font-semibold">Rp
                        {{ number_format($transaction->shipment, 2, ',', '.') }}</th>
                </tr>
                <tr class="bg-white border-b">
                    <th colspan="5" class="py-3 text-right border-r pr-4 font-semibold">Total NET</th>
                    <th class="py-3 text-right border-r pr-4 font-semibold">Rp
                        {{ number_format($transaction->total_price, 2, ',', '.') }}</th>
                </tr>
                <tr class="bg-white border-b">
                    <th colspan="5" class="py-3 text-right border-r pr-4 font-semibold">Nominal Pembayaran</th>
                    <th class="py-3 text-right border-r pr-4 font-semibold">Rp
                        {{ number_format($transaction->total_payment, 2, ',', '.') }}</th>
                </tr>
                <tr class="bg-white border-b">
                    <th colspan="5" class="py-3 text-right border-r pr-4 font-semibold">Kembalian</th>
                    <th class="py-3 text-right border-r pr-4 font-semibold">Rp
                        {{ number_format($transaction->amount, 2, ',', '.') }}
                    </th>
                </tr>
            </tbody>
        </table>
    </div>
    <div class="grid grid-cols-2 gap-4 py-5">
        <div>
            <p class="text-lg" align="center">Hormat Kami,</p>
            <p class="text-lg mt-20 font-semibold underline underline-offset-8" align="center">
                {{ $transaction->store->name }}</p>
        </div>
        <div>
            <p class="text-lg" align="center">Penerima,</p>
            <p class="text-lg mt-20 font-semibold underline underline-offset-8" align="center">
                {{ $transaction->customer->name }}</p>
        </div>
    </div>
    <p class="italic text-sm mt-5" align="center">*Barang yang sudah dibeli tidak dapat dikembalikan</p>
    <p class="italic text-sm" align="center">Terima Kasih ^^</p>
</body>

</html>
