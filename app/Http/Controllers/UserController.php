<?php

namespace App\Http\Controllers;

use App\Models\User;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;

class UserController extends Controller
{
    public function get()
    {
        $users = User::where('id', '!=', Auth::id())->orderBy('id', 'desc')->get();
        
        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => $users
        ]);
    }

    public function find($id)
    {
        $user = $id === '0' ? User::find(Auth::user()->id) : User::find($id);

        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => $user
        ]);
    }

    public function store(Request $request)
    {
        User::create([
            'name' => htmlspecialchars(trim(request('name'))),
            'email' => htmlspecialchars(trim(request('email'))),
            'password' => htmlspecialchars(trim(Hash::make(request('password')))),
            'access' => htmlspecialchars(trim(request('access'))),
        ]);

        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => []
        ]);
    }

    public function edit($id)
    {
        $user = $id === '0' ? User::find(Auth::user()->id) : User::find($id);
        $user->name = htmlspecialchars(trim(request('name')));
        $user->email = htmlspecialchars(trim(request('email')));
        $user->password = Hash::make(htmlspecialchars(trim(request('password'))));
        if ($id !== '0') {
            $user->access = htmlspecialchars(trim(request('access')));
        }
        $user->save();
        
        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => []
        ]);
    }

    public function delete(Request $request)
    {
        User::destroy($request->ids);

        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => []
        ]);
    }

    public function editProfile()
    {
        $user = User::find(Auth::user()->id);
        $user->name = htmlspecialchars(trim(request('name')));
        $user->email = htmlspecialchars(trim(request('email')));
        $user->password = Hash::make(htmlspecialchars(trim(request('password'))));
        $user->save();
        
        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => []
        ]);
    }
}
