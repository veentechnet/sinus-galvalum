<?php

namespace App\Http\Controllers;

use App\Models\Cashier;
use App\Models\Store;
use App\Models\User;

use Illuminate\Support\Facades\Hash;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class CashierController extends Controller
{
    public function get($storeID = '')
    {
        $cashiers = strlen(trim($storeID)) > 0 ? Cashier::with(['User', 'Store'])->where('store_id', $storeID)->orderBy('id', 'desc')->lazy() : Cashier::with(['User', 'Store'])->orderBy('id', 'desc')->lazy();

        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => $cashiers
        ]);
    }

    public function find($id)
    {
        $cashier = $id === '0' ? Cashier::with(['store'])->find(Auth::guard("cashier")->user()->id) : Cashier::find($id);

        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => $cashier
        ]);
    }

    public function store(Request $request)
    {
        Cashier::create([
            'name' => htmlspecialchars(trim(request('name'))),
            'email' => htmlspecialchars(trim(request('email'))),
            'password' => Hash::make(htmlspecialchars(trim(request('password')))),
            'telp' => htmlspecialchars(trim(request('telp'))),
            'address' => htmlspecialchars(trim(request('address'))),
            'store_id' => htmlspecialchars(trim(request('store_id'))),
            'user_id' => Auth::id(),
        ]);

        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => []
        ]);
    }

    public function edit($id)
    {
        $cashier = $id === '0' ? Cashier::find(Auth::guard("cashier")->user()->id) : Cashier::findOrFail($id);
        $cashier->name = htmlspecialchars(trim(request('name')));
        $cashier->email = htmlspecialchars(trim(request('email')));
        $cashier->password = Hash::make(htmlspecialchars(trim(request('password'))));
        $cashier->telp = htmlspecialchars(trim(request('telp')));
        $cashier->address = htmlspecialchars(trim(request('address')));
        if ($id !== '0') {
            $cashier->store_id = htmlspecialchars(trim(request('store_id')));
        }
        $cashier->save();

        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => []
        ]);
    }

    public function delete(Request $request)
    {
        Cashier::destroy($request->ids);
        
        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => []
        ]);
    }
}
