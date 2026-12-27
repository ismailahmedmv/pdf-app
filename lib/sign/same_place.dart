import 'dart:ui';

/// Where something of [size] goes on a page of size [to], to be in the same place as [rect] on a page of size [from].
///
/// Beside an edge it keeps its distance to that edge, as the margins of a document are the same on an upright and a
/// sideways page. Nearer to the middle it keeps its share of the room on both sides, so what is centred stays so.
Offset samePlace(Rect rect, Size from, Size size, Size to) => Offset(
  _along(rect.left, from.width - rect.right, to.width - size.width),
  _along(rect.top, from.height - rect.bottom, to.height - size.height),
);

/// [before] and [after] are the empty room at both sides. [room] is what the other page has for both together.
double _along(double before, double after, double room) {
  final all = before + after;
  if (room <= 0 || all <= 0) return 0;
  final place = before < all / 3
      ? before
      : after < all / 3
      ? room - after
      : before / all * room;
  return place.clamp(0, room);
}
