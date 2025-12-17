<?php

namespace App\Http\Controllers;

use App\Models\Store;
use App\Models\Bank;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class StoreController extends Controller
{
    public function get()
    {
        $store = Store::with(['asset'])->lazy();

        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => $store
        ]);
    }

    public function find($id)
    {
        $store = Store::find($id);

        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => $store
        ]);
    }

    public function store(Request $request)
    {
        Store::create([
            'name' => htmlspecialchars(trim(request('name'))),
            'address' => htmlspecialchars(trim(request('address'))),
            'user_id' => Auth::id(),
        ]);

        $store = Store::orderBy('id', 'desc')->first();

        Bank::create([
            'modal' => htmlspecialchars(trim(request('capital'))),
            'user_id' => Auth::id(),
            'store_id' => $store->id
        ]);

        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => []
        ]);
    }

    public function edit($id)
    {
        $store = Store::findOrFail($id);
        $store->name = htmlspecialchars(trim(request('name')));
        $store->address = htmlspecialchars(trim(request('address')));
        $store->user_id = Auth::id();
        $store->save();

        Bank::where('store_id', $id)->update([
            'modal' => htmlspecialchars(trim(request('capital'))),
        ]);

        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => []
        ]);
    }

    public function delete(Request $request)
    {
        $store = Store::destroy($request->ids);
        $store->delete();

        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => []
        ]);
    }
}
