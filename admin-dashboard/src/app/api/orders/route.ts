import { NextResponse } from 'next/server';
import { getOrders, addOrder, Order } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
    const orders = getOrders();
    return NextResponse.json(orders);
}

export async function POST(request: Request) {
    try {
        const body = await request.json();

        // Basic validation
        if (!body.items || !body.total || !body.customer) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        const newOrder: Order = {
            id: `ORD-${Date.now()}`,
            customer: body.customer,
            items: body.items,
            total: body.total,
            status: 'Pending',
            date: new Date().toLocaleDateString()
        };

        const addedOrder = addOrder(newOrder);
        return NextResponse.json(addedOrder, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create order' }, { status: 500 });
    }
}
