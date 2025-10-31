import { Controller, Sse } from '@nestjs/common';
import { interval, map } from 'rxjs';

@Controller('api/stream')
export class StreamController {
	@Sse()
	stream() {
		return interval(5000).pipe(map((i) => ({ event: 'heartbeat', data: { i } })));
	}
}
