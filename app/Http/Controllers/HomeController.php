<?php

namespace App\Http\Controllers;

use App\Models\Transaction;
use App\Models\TransactionDetail;
use App\Models\Bank;
use App\Models\Spend;
use App\Models\Product;
use App\Models\Project;
use App\Models\Credit;
use App\Models\Customer;

use Illuminate\Http\Request;

class HomeController extends Controller
{
    public function getDailyChart($month, $year, $store = '')
    {
        if (strlen(trim($store)) > 0) {
            return response()->json([
                'status' => 200,
                'message' => 'Success',
                'data' => Transaction::selectRaw('SUM(total_profit) as profit, SUM(total_price) as income, DATE_FORMAT(date, "%d-%m-%Y") as selected_date')->where('store_id', $store)->whereYear('date', $year)->whereMonth('date', $month)->groupByRaw('DAY(date)')->get()
            ]);
        } else {      
            return response()->json([
                'status' => 200,
                'message' => 'Success',
                'data' => Transaction::selectRaw('SUM(total_profit) as profit, SUM(total_price) as income, DATE_FORMAT(date, "%d-%m-%Y") as selected_date')->whereYear('date', $year)->whereMonth('date', $month)->groupByRaw('DAY(date)')->get()
            ]);
        }
    }

    public function getMonthlyChart($year, $store = '')
    {
        if (strlen(trim($store)) > 0) {
            return response()->json([
                'status' => 200,
                'message' => 'Success',
                'data' => Transaction::selectRaw('SUM(total_profit) as profit, SUM(total_price) as income, DATE_FORMAT(date, "%m-%Y") as selected_date')->where('store_id', $store)->whereYear('date', $year)->groupByRaw('MONTH(date)')->get()
            ]);
        } else {      
            return response()->json([
                'status' => 200,
                'message' => 'Success',
                'data' => Transaction::selectRaw('SUM(total_profit) as profit, SUM(total_price) as income, DATE_FORMAT(date, "%m-%Y") as selected_date')->whereYear('date', $year)->groupByRaw('MONTH(date)')->get()
            ]);
        }
    }

    public function getYearlyChart($store = '')
    {
        if (strlen(trim($store)) > 0) {
            return response()->json([
                'status' => 200,
                'message' => 'Success',
                'data' => Transaction::selectRaw('SUM(total_profit) as profit, SUM(total_price) as income, DATE_FORMAT(date, "%Y") as selected_date')->where('store_id', $store)->groupByRaw('YEAR(date)')->get()
            ]);
        } else {      
            return response()->json([
                'status' => 200,
                'message' => 'Success',
                'data' => Transaction::selectRaw('SUM(total_profit) as profit, SUM(total_price) as income, DATE_FORMAT(date, "%Y") as selected_date')->groupByRaw('YEAR(date)')->get()
            ]);
        }
    }

    public function getResume($store = '')
    {
        if (strlen(trim($store)) > 0) {
            $income = Transaction::where('store_id', $store)->sum('total_price');
            $profit = Transaction::where('store_id', $store)->sum('total_profit');

            $modal = Bank::where('store_id', $store)->sum('modal');
            $spend_store = Spend::where('store_id', $store)->where('category', 'Toko')->sum('total');
            $asset_store = ($modal+$income)-$spend_store;

            $shipment = Transaction::where('store_id', $store)->sum('shipment');
            $spend_car = Spend::where('store_id', $store)->where('category', 'Mobil')->sum('total');
            $asset_car = $shipment-$spend_car;

            $stockValue = Product::selectRaw('(quantity*purchase) as stock_value')->where('store_id', $store)->get();
            $stockValue = $stockValue->sum('stock_value');
            $projectValue = Project::where('store_id', $store)->sum('value');

            $totalTransaction = Transaction::where('store_id', $store)->count();
            $totalTransactionProduct = TransactionDetail::where('store_id', $store)->count();
            $totalCustomer = Customer::where('store_id', $store)->count();

            $debt = Credit::where('store_id', $store)->sum('debt');
            $credit = Credit::where('store_id', $store)->sum('credit');

            return response()->json([
                'status' => 200,
                'message' => 'Success',
                'data' => array(
                    'income' => floatval($income),
                    'profit' => floatval($profit),
                    'asset_store' => floatval($asset_store),
                    'asset_car' => floatval($asset_car),
                    'stockValue' => floatval($stockValue),
                    'projectValue' => floatval($projectValue),
                    'totalTransaction' => floatval($totalTransaction),
                    'totalTransactionProduct' => floatval($totalTransactionProduct),
                    'totalCustomer' => floatval($totalCustomer),
                    'debt' => floatval($debt),
                    'credit' => floatval($credit)
                )
            ]);
        } else {
            $income = Transaction::sum('total_price');
            $profit = Transaction::sum('total_profit');

            $modal = Bank::sum('modal');
            $spend_store = Spend::where('category', 'Toko')->sum('total');
            $asset_store = ($modal+$income)-$spend_store;

            $shipment = Transaction::sum('shipment');
            $spend_car = Spend::where('category', 'Mobil')->sum('total');
            $asset_car = $shipment-$spend_car;

            $stockValue = Product::selectRaw('(quantity*purchase) as stock_value')->get();
            $stockValue = $stockValue->sum('stock_value');
            $projectValue = Project::sum('value');

            $totalTransaction = Transaction::count();
            $totalTransactionProduct = TransactionDetail::count();
            $totalCustomer = Customer::count();

            $debt = Credit::sum('debt');
            $credit = Credit::sum('credit');

            return response()->json([
                'status' => 200,
                'message' => 'Success',
                'data' => array(
                    'income' => floatval($income),
                    'profit' => floatval($profit),
                    'asset_store' => floatval($asset_store),
                    'asset_car' => floatval($asset_car),
                    'stockValue' => floatval($stockValue),
                    'projectValue' => floatval($projectValue),
                    'totalTransaction' => floatval($totalTransaction),
                    'totalTransactionProduct' => floatval($totalTransactionProduct),
                    'totalCustomer' => floatval($totalCustomer),
                    'debt' => floatval($debt),
                    'credit' => floatval($credit)
                )
            ]);
        }
    }
}
