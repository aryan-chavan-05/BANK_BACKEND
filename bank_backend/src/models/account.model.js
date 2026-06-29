const mongoose = require("mongoose");
const ledgerModel = require("src/models/ledger.model.js");

const accountSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: [true,"User Is required For Transaction"],
        index: true
    },
    status: {
        type: String,
        enum:{
            values:["ACTIVE","FROZEN","CLOSED"],
            message:"Status can be either Active, Frozen or Closed"
        },
        default: "ACTIVE"
    },
    currency:{
        type: String,
        required:[true,"Currency is required for transaction"],
        default: "INR"
    }
},{
    timestamps: true
})

accountSchema.index({user: 1 , status: 1});

accountSchema.methods.getBalance = async function (){
    const balanceData = await ledgerModel.aggregate([
    {$match: { account: this._id}},
    {
        $group: {
            _id: null,
            totalDebit: {
                $sum:{
                    $cond:[
                        {$eq: ["$type", "DEBIT"]},
                        "$amount",
                        0
                    ]
                }
            },
            totlaCredit:{
                $sum:{
                    $cond:[
                        {$eq: ["$type","CREDIT"]},
                        "$amount",
                        0
                    ]
                }
            }
        }
    },
    {
        $project: {
            _id: 0,
            balance: {$subtract: ["$totalCredit","$totalDebit"]}
        }
    }
    ])

    if(balanceData.length === 0){
        return 0
    }

    return balanceData[ 0 ].balance
}

const accountModel = new mongoose.model("account", accountSchema);

module.exports = accountModel;