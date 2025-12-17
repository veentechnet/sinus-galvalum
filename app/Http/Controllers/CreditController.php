<?php

namespace App\Http\Controllers;

use App\Models\Credit;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;


class CreditController extends Controller
{
    public function get($storeID = '')
    {
        $credits = strlen(trim($storeID)) > 0 ? Credit::with(['Store', 'User'])->where('store_id',
        $storeID)->orderBy('id',
        'desc')->lazy() : Credit::with(['Store', 'User'])->orderBy('id', 'desc')->lazy();

        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => $credits
        ]);
    }

    public function getTotal($storeID = '')
    {
        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => array(
                'total_debt' => strlen(trim($storeID)) > 0 ? Credit::with(['Store', 'User'])->where('store_id', $storeID)->sum('debt') : Credit::with(['Store', 'User'])->sum('debt'),
                'total_credit' => strlen(trim($storeID)) > 0 ? Credit::with(['Store', 'User'])->where('store_id', $storeID)->sum('credit') : Credit::with(['Store', 'User'])->sum('credit')
            )
        ]);
    }

    public function find($id)
    {
        $credit = Credit::find($id);

        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => $credit
        ]);
    }

    public function store(Request $request)
    {
        Credit::create([
            'name' => htmlspecialchars(trim($request->name)),
            'debt' => htmlspecialchars(trim($request->debt)),
            'credit' => htmlspecialchars(trim($request->credit)),
            'desc' => htmlspecialchars(trim($request->desc)),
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
        Credit::find($id)->update([
            'name' => htmlspecialchars(trim($request->name)),
            'debt' => htmlspecialchars(trim($request->debt)),
            'credit' => htmlspecialchars(trim($request->credit)),
            'desc' => htmlspecialchars(trim($request->desc)),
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
        Credit::destroy($request->ids);

        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => []
        ]);
    }
}
