<?php

namespace App\Http\Controllers;

use App\Models\Spend;
use App\Models\Bank;
use App\Models\Transaction;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class SpendController extends Controller
{
    private function dateIsValid($filteredDate)
    {
        $validDateFormat = 'Y-m-d';
        $validDate = \DateTime::createFromFormat($validDateFormat, $filteredDate);

        return $validDate && $validDate->format($validDateFormat) === $filteredDate;
    }

    public function get($dateFrom = '', $dateTo = '', $store = '') {
        if (strlen(trim($store)) > 0) {
            $spends = $this->dateIsValid($dateFrom) && $this->dateIsValid($dateTo) ?
            Spend::with(['User', 'Store'])->where('store_id', $store)->whereBetween('date',
            [$dateFrom, date('Y-m-d', strtotime('+1 day', strtotime($dateTo)))])->orderBy('id', 'desc')->lazy() :
            Spend::with(['User', 'Store'])->where('store_id', $store)->orderBy('id', 'desc')->lazy();
        } else {
            $spends = $this->dateIsValid($dateFrom) && $this->dateIsValid($dateTo) ?
            Spend::with(['User', 'Store'])->whereBetween('date',
            [$dateFrom, date('Y-m-d', strtotime('+1 day', strtotime($dateTo)))])->orderBy('id', 'desc')->lazy() :
            Spend::with(['User', 'Store'])->orderBy('id', 'desc')->lazy();
        }

        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => $spends
        ]);
    }

    public function getAssets($store = '')
    {
        if (strlen(trim($store)) === 0) {
            $asset_store = Bank::sum('modal') + Transaction::sum('total_price') - Spend::where('category', 'Toko')->sum('total');
            $asset_car = Transaction::sum('shipment') - Spend::where('category', 'Mobil')->sum('total');

            return response()->json([
                'status' => 200,
                'message' => 'Success',
                'data' => array(
                    'modal' => floatval(Bank::sum('modal')),
                    'income' => floatval(Transaction::sum('total_price')),
                    'spend_store' => floatval(Spend::where('category', 'Toko')->sum('total')),
                    'shipment' => floatval(Transaction::sum('shipment')),
                    'spend_car' => floatval(Spend::where('category', 'Mobil')->sum('total')),
                    'asset_store' => $asset_store,
                    'asset_car' => $asset_car,
                    'asset_total' => $asset_store + $asset_car,
                )
            ]);
        }

        $asset_store = Bank::where('store_id', $store)->sum('modal') + Transaction::where('store_id', $store)->sum('total_price') - Spend::where('store_id', $store)->where('category', 'Toko')->sum('total');
        $asset_car = Transaction::where('store_id', $store)->sum('shipment') - Spend::where('store_id', $store)->where('category', 'Mobil')->sum('total');

        return response()->json([
                'status' => 200,
                'message' => 'Success',
                'data' => array(
                'modal' => floatval(Bank::where('store_id', $store)->sum('modal')),
                'income' => floatval(Transaction::where('store_id', $store)->sum('total_price')),
                'spend_store' => floatval(Spend::where('store_id', $store)->where('category', 'Toko')->sum('total')),
                'shipment' => floatval(Transaction::where('store_id', $store)->sum('shipment')),
                'spend_car' => floatval(Spend::where('store_id', $store)->where('category', 'Mobil')->sum('total')),
                'asset_store' => $asset_store,
                'asset_car' => $asset_car,
                'asset_total' => $asset_store + $asset_car,
            )
        ]);
    }

    public function store() {
        Spend::create([
            'name' => htmlspecialchars(trim(request('name'))),
            'category' => htmlspecialchars(trim(request('category'))),
            'total' => htmlspecialchars(trim(request('total'))),
            'quantity' => htmlspecialchars(trim(request('quantity'))),
            'date_filter' => date('Y-m-d'),
            'store_id' => trim(request('store_id')),
            'user_id' => Auth::id()
        ]);
    }

    public function delete(Request $request)
    {
        Spend::destroy($request->ids);

        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => []
        ]);
    }
}
