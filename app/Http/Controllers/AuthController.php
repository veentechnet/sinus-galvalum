<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

use App\Models\User;
use App\Models\Cashier;

use Hash;
use Validator;
use Auth;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email' => 'required|email',
            'password' => 'required',
            'level' => Rule::in(['admin', 'cashier'])
        ]);

        if ($validator->fails()) {
            return redirect()->back()->withErrors($validator)->withInput();
        }

        switch ($request->level) {
            case 'cashier':
                if (Auth::guard('cashier')->attempt($request->only(['email', 'password']))) {
                    $request->session()->regenerate();

                    return redirect()->intended('/staff/cashier');
                }
                break;
            
            default:
                if (Auth::guard('admin')->attempt($request->only(['email', 'password']))) {
                    setcookie("access_role", Auth::guard('admin')->user()->access, time() * 30 + 3600, "/");
                    $request->session()->regenerate();

                    return redirect()->intended('/admin/dashboard');
                }
                break;
        }

        

        return redirect()->back()->withErrors(['email' => 'Akun tidak Valid!'])->withInput();

    }

    public function logout(Request $request, $level)
    {
        Auth::guard($level)->logout();
        setcookie("access_role", "", time() - 3600, "/");
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/');
    }
}
