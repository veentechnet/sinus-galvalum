<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Cart extends Model
{
    use HasFactory;

    protected $table = "cart";

    protected $fillable = [
        'code', 'name', 'amount', 'price', 'purchase', 'sub_total', 'sub_profit', 'cashier_id', 'store_id'
    ];

    public function cashier()
    {
        return $this->belongsTo(Cashier::class);
    }

    public function store()
    {
        return $this->belongsTo(Store::class);
    }
}
