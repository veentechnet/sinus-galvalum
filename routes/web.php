<?php

use Illuminate\Support\Facades\Route;

use App\Http\Controllers\AuthController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\ProjectController;
use App\Http\Controllers\StoreController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\CashierController;
use App\Http\Controllers\CustomerController;
use App\Http\Controllers\CreditController;
use App\Http\Controllers\TransactionController;
use App\Http\Controllers\SpendController;
use App\Http\Controllers\HomeController;

use App\Http\Middleware\Authenticate;
use App\Http\Middleware\RedirectIfAuthenticated;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

Route::middleware([RedirectIfAuthenticated::class])->group(function () {
    Route::get('/', function () {
        return view('auth.login');
    });
    Route::post('/login', [AuthController::class, 'login']);
});


Route::middleware(['auth:admin'])->group(function () {
    Route::prefix('admin')->group(function () {
        Route::get('/logout/{level}', [AuthController::class, 'logout']);

        Route::get('/products/{storeID?}', [ProductController::class, 'get']);
        Route::get('/product/{id}', [ProductController::class, 'find']);
        Route::get('/products_flow/{dateFrom?}/{dateTo?}/{storeID?}', [ProductController::class, 'getFlow']);

        Route::get('/projects/{storeID?}', [ProjectController::class, 'get']);
        Route::get('/project/{id}/expenses', [ProjectController::class, 'getExpenses']);
        Route::get('/project/{id}/expenses-total', [ProjectController::class, 'getExpensesTotal']);
        Route::get('/project/{id}', [ProjectController::class, 'find']);

        Route::get('/users', [UserController::class, 'get']);
        Route::get('/user/{id}', [UserController::class, 'find']);

        Route::get('/cashiers/{storeID?}', [CashierController::class, 'get']);
        Route::get('/cashier/{id}', [CashierController::class, 'find']);

        Route::get('/stores', [StoreController::class, 'get']);
        Route::get('/store/{id}', [StoreController::class, 'find']);

        Route::get('/customers/{storeID?}', [CustomerController::class, 'get']);
        Route::get('/customer/{id}', [CustomerController::class, 'find']);

        Route::get('/credits/{storeID?}', [CreditController::class, 'get']);
        Route::get('/credit/{id}', [CreditController::class, 'find']);
        Route::get('/credits-total/{storeID?}', [CreditController::class, 'getTotal']);

        Route::get('/transactions/{dateFrom?}/{dateTo?}/{storeID?}', [TransactionController::class, 'get']);
        Route::get('/transactions_detail/{id}', [TransactionController::class, 'getDetail']);

        Route::get('/spend_asset/{store?}', [SpendController::class, 'getAssets']);
        Route::get('/spends/{dateFrom?}/{dateTo?}/{storeID?}', [SpendController::class, 'get']);

        Route::get('/dashboard/resume/{storeID?}', [HomeController::class, 'getResume']);
        Route::get('/dashboard/yearly/{storeID?}', [HomeController::class, 'getYearlyChart']);
        Route::get('/dashboard/monthly/{year}/{storeID?}', [HomeController::class, 'getMonthlyChart']);
        Route::get('/dashboard/daily/{month}/{year}/{storeID?}', [HomeController::class, 'getDailyChart']);

        Route::patch('/user/{id}', [UserController::class, 'edit']);

        Route::middleware(['admin-access'])->group(function () {
            Route::post('/product', [ProductController::class, 'store']);
            Route::patch('/product/{id}', [ProductController::class, 'edit']);
            Route::delete('/products/delete', [ProductController::class, 'delete']);

            Route::post('/project', [ProjectController::class, 'store']);
            Route::post('/project/expense', [ProjectController::class, 'storeExpense']);
            Route::patch('/project/{id}', [ProjectController::class, 'edit']);
            Route::delete('/projects/delete', [ProjectController::class, 'delete']);
            Route::delete('/project/{id}/delete', [ProjectController::class, 'deleteExpense']);

            Route::post('/user', [UserController::class, 'store']);
            Route::delete('/users/delete', [UserController::class, 'delete']);

            Route::post('/cashier', [CashierController::class, 'store']);
            Route::patch('/cashier/{id}', [CashierController::class, 'edit']);
            Route::delete('/cashiers/delete', [CashierController::class, 'delete']);

            Route::post('/store', [StoreController::class, 'store']);
            Route::patch('/store/{id}', [StoreController::class, 'edit']);
            Route::delete('/stores/delete', [StoreController::class, 'delete']);

            Route::post('/customer', [CustomerController::class, 'store']);
            Route::patch('/customer/{id}', [CustomerController::class, 'edit']);
            Route::delete('/customers/delete', [CustomerController::class, 'delete']);

            Route::post('/credit', [CreditController::class, 'store']);
            Route::patch('/credit/{id}', [CreditController::class, 'edit']);
            Route::delete('/credits/delete', [CreditController::class, 'delete']);

            Route::delete('/transactions_retur/{id}', [TransactionController::class, 'retur']);

            Route::delete('/spends/delete', [SpendController::class, 'delete']);
            Route::post('/spend', [SpendController::class, 'store']);
        });

        Route::get('/{route?}',function(){
            return view('content');
        });

        // Route::get('/dashboard',function(){
        // return view('admin.dashboard');
        // });
    });
});

Route::middleware(['auth:cashier'])->group(function () {
    Route::prefix('staff')->group(function () {
        Route::get('/logout/{level}', [AuthController::class, 'logout']);

        Route::get('/products', [ProductController::class, 'get']);
        Route::get('/customers', [CustomerController::class, 'get']);
        Route::post('/customer', [CustomerController::class, 'store']);
        Route::get('/cartsubtotal', [TransactionController::class, 'getCartSubTotal']);

        Route::get('/cart', [TransactionController::class, 'getCart']);
        Route::get('/cart/{id}', [TransactionController::class, 'findCart']);
        Route::post('/cart', [TransactionController::class, 'addToCart']);
        Route::patch('/cart/edit/{id}', [TransactionController::class, 'editCartAmount']);
        Route::delete('/cart/delete/{id}', [TransactionController::class, 'removeCartIem']);

        Route::get('/transaction/invoice/{id}', [TransactionController::class, 'getInvoice']);
        Route::post('/transaction', [TransactionController::class, 'store']);

        Route::get('/cashier/{id}', [CashierController::class, 'find']);
        Route::patch('/cashier/{id}', [CashierController::class, 'edit']);

        Route::get('/{route?}',function(){
            return view('content');
        });
    });
});
