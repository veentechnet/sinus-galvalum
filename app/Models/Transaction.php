<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Transaction extends Model
{
    use HasFactory;
    protected $table = "transactions";

    protected $fillable = [
        'total_price', 'shipment', 'total_payment', 'amount', 'total_profit', 'date_filter', 'store_id', 'user_id',
        'customer_id'
    ];

    public $timestamps = false;

    public function user() {
        return $this->belongsTo(Cashier::class);
    }

    public function customer() {
        return $this->belongsTo(Customer::class);
    }

    public function detail() {
        return $this->hasMany(TransactionDetail::class);
    }

    public function store()
    {
        return $this->belongsTo(Store::class);
    }
}
