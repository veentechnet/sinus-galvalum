<?php

namespace App\Http\Controllers;

use App\Models\Customer;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class CustomerController extends Controller
{
    public function get($storeID = '')
    {
        if (Auth::guard("cashier")->check()) {
            $storeID = Auth::guard("cashier")->user()->store_id;
        }
        $customers = strlen(trim($storeID)) > 0 ? Customer::with(['Store'])->where('store_id',
        $storeID)->orderBy('id',
        'desc')->lazy() : Customer::with(['Store'])->orderBy('id', 'desc')->lazy();

        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => $customers
        ]);
    }

    public function find($id)
    {
        $customer = Customer::find($id);

        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => $customer
        ]);
    }

    public function store(Request $request)
    {
        $store_id = htmlspecialchars(trim($request->store_id));
        if (Auth::guard("cashier")->check()) {
            $store_id = Auth::guard("cashier")->user()->store_id;
        }
        Customer::create([
            'name' => htmlspecialchars(trim($request->name)),
            'address' => htmlspecialchars(trim($request->address)),
            'telp' => htmlspecialchars(trim($request->telp)),
            'store_id' => $store_id,
        ]);

        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => []
        ]);
    }

    public function edit(Request $request, $id)
    {
        Customer::find($id)->update([
            'name' => htmlspecialchars(trim($request->name)),
            'address' => htmlspecialchars(trim($request->address)),
            'telp' => htmlspecialchars(trim($request->telp)),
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
        Customer::destroy($request->ids);

        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => []
        ]);
    }
}
