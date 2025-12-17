<?php

namespace App\Http\Controllers;

use App\Models\Project;
use App\Models\ProjectDetail;
use App\Models\User;
use App\Models\Store;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ProjectController extends Controller
{
    public function get($storeID = '')
    {
        $project = strlen(trim($storeID)) > 0 ? Project::with(['User', 'Store'])->where('store_id',
        $storeID)->orderBy('id',
        'desc')->lazy() : Project::with(['User', 'Store'])->orderBy('number', 'asc')->lazy();

        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => $project
        ]);
    }

    public function find($id)
    {
        $project = Project::find($id);

        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => $project
        ]);
    }

    public function store(Request $request)
    {
        Project::create([
            'number' => htmlspecialchars(trim($request->number)),
            'name' => htmlspecialchars(trim($request->name)),
            'address' => htmlspecialchars(trim($request->address)),
            'type' => htmlspecialchars(trim($request->type)),
            'size' => htmlspecialchars(trim($request->size)),
            'value' => htmlspecialchars(trim($request->value)),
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
        Project::find($id)->update([
            'number' => htmlspecialchars(trim($request->number)),
            'name' => htmlspecialchars(trim($request->name)),
            'address' => htmlspecialchars(trim($request->address)),
            'type' => htmlspecialchars(trim($request->type)),
            'size' => htmlspecialchars(trim($request->size)),
            'value' => htmlspecialchars(trim($request->value)),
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
        Project::destroy($request->ids);

        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => []
        ]);
    }

    public function getExpenses($id)
    {
        $project = ProjectDetail::with(['Store'])->where('project_id', $id)->orderBy('id', 'desc')->get();

        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => $project
        ]);
    }

    public function getExpensesTotal($id)
    {
        $project = Project::find($id);
        $value = $project ? $project->value : 0;

        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => $value - ProjectDetail::with(['Store'])->where('project_id', $id)->sum('price')
        ]);
    }

    public function storeExpense(Request $request)
    {
        ProjectDetail::create([
            'desc' => htmlspecialchars(trim(request('desc'))),
            'quantity' => htmlspecialchars(trim(request('quantity'))),
            'price' => htmlspecialchars(trim(request('price'))),
            'store_id' => htmlspecialchars(trim(request('store_id'))),
            'project_id' => htmlspecialchars(trim(request('project_id'))),
        ]);
    }

    public function deleteExpense($expenseId)
    {
        ProjectDetail::destroy($expenseId);

        return response()->json([
            'status' => 200,
            'message' => 'Success',
            'data' => []
        ]);
    }
}
