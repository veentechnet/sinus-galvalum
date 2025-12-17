<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\Store;
use App\Models\User;
use App\Models\TransactionDetail;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ProductController extends Controller
{
    private function dateIsValid($filteredDate)
    {
        $validDateFormat = 'Y-m-d';
        $validDate = \DateTime::createFromFormat($validDateFormat, $filteredDate);

        return $validDate && $validDate->format($validDateFormat) === $filteredDate;
    }

    public function get($storeID = '')
    {
        if (Auth::guard("cashier")->check()) {
            $storeID = Auth::guard("cashier")->user()->store_id;
        }
        $product = strlen(trim($storeID)) > 0 ? Product::with(['User', 'Store'])->where('store_id',
        $storeID)->orderBy('updated_at',
        'desc')->lazy() : Product::with(['User', 'Store'])->orderBy('updated_at', 'desc')->lazy();

        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => $product
        ]);
    }

    public function find($id)
    {
        $product = Product::find($id);

        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => $product
        ]);
    }

    public function store(Request $request)
    {
        if (Product::where('code', $request->code)->where('store_id', $request->store_id)->first()) {
            return response()->json([
                'status' => 409,
                'message' => 'Conflict',
                'data' => []
            ], 409);
        }
        Product::create([
            'code' => htmlspecialchars(trim($request->code)),
            'name' => htmlspecialchars(trim($request->name)),
            'quantity' => htmlspecialchars(trim($request->quantity)),
            'purchase' => htmlspecialchars(trim($request->purchase)),
            'price' => htmlspecialchars(trim($request->price)),
            'price_other' => htmlspecialchars(trim($request->price_other)),
            'store_id' => htmlspecialchars(trim($request->store_id)),
            'user_id' => Auth::id(),
        ]);

        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => []
        ]);
    }

    public function edit(Request $request, $id)
    {
        Product::find($id)->update([
            'code' => htmlspecialchars(trim($request->code)),
            'name' => htmlspecialchars(trim($request->name)),
            'quantity' => htmlspecialchars(trim($request->quantity)),
            'purchase' => htmlspecialchars(trim($request->purchase)),
            'price' => htmlspecialchars(trim($request->price)),
            'price_other' => htmlspecialchars(trim($request->price_other)),
            'store_id' => htmlspecialchars(trim($request->store_id)),
        ]);

        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => []
        ]);
    }

    public function delete(Request $request)
    {
        Product::destroy($request->ids);

        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => []
        ]);
    }

    public function getFlow($dateFrom = '', $dateTo = '', $storeID = '')
    {
        if (strlen(trim($storeID)) > 0) {
            $product = $this->dateIsValid($dateFrom) && $this->dateIsValid($dateTo) ?
            TransactionDetail::with(['Transaction' => function($query) use($dateFrom, $dateTo) {
                $query->whereBetween('date', [$dateFrom, date('Y-m-d', strtotime('+1 day', strtotime($dateTo)))]);
            }, 'Store'])->where('store_id', $storeID)->orderBy('id', 'desc')->lazy() :
            TransactionDetail::with(['Transaction', 'Store'])->where('store_id', $storeID)->orderBy('id', 'desc')->lazy();
        } else {
            $product = $this->dateIsValid($dateFrom) && $this->dateIsValid($dateTo) ?
            TransactionDetail::with(['Transaction' => function($query) use($dateFrom, $dateTo) {
                $query->whereBetween('date', [$dateFrom, date('Y-m-d', strtotime('+1 day', strtotime($dateTo)))]);
            }, 'Store'])->orderBy('id', 'desc')->lazy() :
            TransactionDetail::with(['Transaction', 'Store'])->orderBy('id', 'desc')->lazy();
        }

        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => $product
        ]);
    }
}
