<?php

namespace App\Http\Controllers;

use App\Models\Transaction;
use App\Models\TransactionDetail;
use App\Models\Product;
use App\Models\Cart;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class TransactionController extends Controller
{
    private function dateIsValid($filteredDate)
    {
        $validDateFormat = 'Y-m-d';
        $validDate = \DateTime::createFromFormat($validDateFormat, $filteredDate);

        return $validDate && $validDate->format($validDateFormat) === $filteredDate;
    }

    public function get($dateFrom = '', $dateTo = '', $store = '') {
        if (strlen(trim($store)) > 0) {
            $transactions = $this->dateIsValid($dateFrom) && $this->dateIsValid($dateTo) ?
            Transaction::with(['User', 'Customer','Store'])->where('store_id', $store)->whereBetween('date',
            [$dateFrom, date('Y-m-d', strtotime('+1 day', strtotime($dateTo)))])->orderBy('id', 'desc')->lazy() :
            Transaction::with(['User', 'Customer','Store'])->where('store_id', $store)->orderBy('id', 'desc')->lazy();
        } else {
            $transactions = $this->dateIsValid($dateFrom) && $this->dateIsValid($dateTo) ?
            Transaction::with(['User', 'Customer','Store'])->whereBetween('date',
            [$dateFrom, date('Y-m-d', strtotime('+1 day', strtotime($dateTo)))])->orderBy('id', 'desc')->lazy() :
            Transaction::with(['User', 'Customer','Store'])->orderBy('id', 'desc')->lazy();
        }
        
        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => $transactions
        ]);
    }

    public function getDetail($id)
    {
        $transactions = TransactionDetail::where('transaction_id', $id)->lazy();

        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => $transactions
        ]);
    }

    public function retur($id)
    {
        DB::raw('lock tables transactions write');
        DB::raw('lock tables transaction_details write');
        DB::raw('lock tables products write');

        $detailTransaction = TransactionDetail::where('transaction_id', $id)->lazy();

        foreach ($detailTransaction as $dataDetail) {
            $product = Product::where('code', $dataDetail->code)->where('store_id', $dataDetail->store_id)->first();
            if ($product) {
                $product->quantity += $dataDetail->quantity;
                $product->save();
            } else {
                Product::create([
                    'code' => htmlspecialchars(trim($dataDetail->code)),
                    'name' => htmlspecialchars(trim($dataDetail->product)),
                    'quantity' => htmlspecialchars(trim($dataDetail->quantity)),
                    'purchase' => htmlspecialchars(trim($dataDetail->purchase)),
                    'price' => htmlspecialchars(trim($dataDetail->price)),
                    'price_other' => htmlspecialchars(trim($dataDetail->price)),
                    'store_id' => htmlspecialchars(trim($dataDetail->store_id)),
                    'user_id' => Auth::id(),
                ]);
            }
            $dataDetail->delete();
        }

        Transaction::destroy($id);

        DB::raw('unlock tables');

        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => []
        ]);
    }

    public function addToCart(Request $request)
    {
        DB::raw('lock tables products write');
        DB::raw('lock tables cart write');

        $existingCart = Cart::where('code', $request->code)->where('price', $request->price)->where('cashier_id',
        Auth::guard("cashier")->user()->id)->where('store_id', Auth::guard("cashier")->user()->store_id)->first();

        $product = Product::where('code', $request->code)->where('store_id',
        Auth::guard("cashier")->user()->store_id)->first();

        if ($product && $product->quantity < $request->amount) {
            return response()->json([
                'status' => 406,
                'message' => 'insufficient stock',
                'data' => []
            ], 406);
        }

        if ($existingCart) {
            $existingCart->amount += $request->amount;
            $existingCart->sub_total += $request->amount*$request->price;
            $existingCart->save();
        } else {
            Cart::create([
                'code' => $request->code,
                'name' => $request->name,
                'amount' => $request->amount,
                'purchase' => $request->purchase,
                'price' => $request->price,
                'sub_total' => $request->amount*$request->price,
                'sub_profit' => ($request->price-$request->purchase)*$request->amount,
                'cashier_id' => Auth::guard("cashier")->user()->id,
                'store_id' => Auth::guard("cashier")->user()->store_id
            ]);
        }

        if ($product) {
            $product->quantity -= $request->amount;
            $product->save();
        }

        DB::raw('unlock tables');

        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => []
        ]);
    }

    public function getCart()
    {
        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => Cart::where('cashier_id', Auth::guard("cashier")->user()->id)->where('store_id', Auth::guard("cashier")->user()->store_id)->orderBy('updated_at', 'desc')->lazy()
        ]);
    }

    public function getCartSubTotal()
    {
        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => Cart::where('cashier_id', Auth::guard("cashier")->user()->id)->where('store_id', Auth::guard("cashier")->user()->store_id)->orderBy('updated_at', 'desc')->sum('sub_total')
        ]);
    }

    public function findCart($id)
    {
        $cart = Cart::find($id);

        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => $cart
        ]);
    }

    public function editCartAmount(Request $request, $id)
    {
        DB::raw('lock tables products write');
        DB::raw('lock tables cart write');
        
        $cart = Cart::find($id);
        $product = Product::where('code', $cart->code)->where('store_id', Auth::guard("cashier")->user()->store_id)->first();

        if ($product && ($product->quantity+$cart->amount) < $request->amount) {
            return response()->json([
                'status' => 406,
                'message' => 'insufficient stock',
                'data' => []
            ], 406);
        }
        if ($product) {
            $product->quantity -= $request->amount - $cart->amount;
            $product->save();
        }

        $cart->amount = $request->amount;
        $cart->sub_total = $request->amount*$cart->price;
        $cart->sub_profit = ($cart->price-$cart->purchase)*$request->amount;
        $cart->save();

        DB::raw('unlock tables');

        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => []
        ]);
    }

    public function removeCartIem($id)
    {
        DB::raw('lock tables products write');
        DB::raw('lock tables cart write');

        $cart = Cart::find($id);
        $product = Product::where('code', $cart->code)->where('store_id', Auth::guard("cashier")->user()->store_id)->first();

        if ($product) {
            $product->quantity += $cart->amount;
            $product->save();
        } else {
            Product::create([
                'code' => htmlspecialchars(trim($cart->code)),
                'name' => htmlspecialchars(trim($cart->name)),
                'quantity' => htmlspecialchars(trim($cart->amount)),
                'purchase' => htmlspecialchars(trim($cart->price)),
                'price' => htmlspecialchars(trim($cart->price)),
                'price_other' => htmlspecialchars(trim($cart->price)),
                'store_id' => Auth::guard("cashier")->user()->store_id,
                'user_id' => Auth::id(),
            ]);
        }

        $cart->delete();

        DB::raw('unlock tables');

        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => []
        ]);
    }

    public function store(Request $request)
    {
        DB::raw('lock tables transactions write');
        DB::raw('lock tables transaction_details write');
        DB::raw('lock tables products write');
        DB::raw('lock tables cart write');

        if (Cart::where('cashier_id', Auth::guard("cashier")->user()->id)->where('store_id', Auth::guard("cashier")->user()->store_id)->count() == 0) {
            return response()->json([
                'status' => 400,
                'message' => 'Bad Request',
                'data' => []
            ], 400);
        }
        $transaction = Transaction::create([
            'total_price' => Cart::where('cashier_id', Auth::guard("cashier")->user()->id)->where('store_id', Auth::guard("cashier")->user()->store_id)->sum('sub_total') + $request->shipment,
            'shipment' => $request->shipment,
            'total_payment' => $request->paid,
            'amount' => $request->changes,
            'total_profit' => Cart::where('cashier_id', Auth::guard("cashier")->user()->id)->where('store_id', Auth::guard("cashier")->user()->store_id)->sum('sub_profit'),
            'date_filter' => date('Y-m-d'),
            'store_id' => Auth::guard("cashier")->user()->store_id,
            'user_id' => Auth::guard("cashier")->user()->id,
            'customer_id' => $request->customer
        ]);

        $cart = Cart::where('cashier_id', Auth::guard("cashier")->user()->id)->where('store_id', Auth::guard("cashier")->user()->store_id)->orderBy('updated_at', 'desc')->lazy();

        foreach ($cart as $product) {
            TransactionDetail::create([
                'code' => $product->code,
                'product' => $product->name,
                'quantity' => $product->amount,
                'purchase' => $product->purchase,
                'price' => $product->price,
                'profit' => $product->sub_profit,
                'store_id' => Auth::guard("cashier")->user()->store_id,
                'transaction_id' => $transaction->id
            ]);

            $product->delete();
        }

        DB::raw('unlock tables');

        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => $transaction->id
        ]);
    }

    public function getInvoice($transactionID) {
        $transaction = Transaction::with(['user', 'customer', 'detail', 'store'])
        ->where('user_id', Auth::guard("cashier")->user()->id)
        ->where('store_id',Auth::guard("cashier")->user()->store_id)->find($transactionID);

        if (!$transaction) {
            return abort(404);
        }

        return view('invoice', compact('transaction'));
    }
}
